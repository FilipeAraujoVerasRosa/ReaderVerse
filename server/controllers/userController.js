const User = require("../models/user");
const Book = require('../models/book');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const registerUser = async function (req, res) {
    const { username, email, password, name, adminSecret } = req.body;

    try {
        const user = await User.findOne({ email })
        if (user) {
            return res.status(400).json({ message: 'Email already registered.'});
        }

        if (adminSecret && adminSecret !== process.env.ADMIN_SECRET) {
            return res.status(400).json({ message: 'Invalid secret for admin registration.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const isAdmin = adminSecret === process.env.ADMIN_SECRET;

        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            name,
            isAdmin
        });
        await newUser.save();

        console.log("User registered successfully!");
        return res.status(201).json({ 
            message: isAdmin ? 'Admin registered successfully!' : 'User registered successfully!',
            user: newUser 
        });

    } catch (err) {
        return res.status(500).json({ message: 'Error creating user', error: err });
    }

};

const loginUser = async function (req, res) {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ "username": username });
        if (!user) {
            return res.status(400).json({ message: 'Invalid username'});
       
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid password'});

        }

        const token = jwt.sign({ id: user._id, username: user.username}, process.env.JWT_SECRET,);
        res.json({ token, user: {id: user._id, username: user.username, isAdmin: user.isAdmin}});

    } catch (error) {
        console.error(error);

        return res.status(500).json({ error: 'Login failed'});

    }
}

const getAllUsers = async function (req, res) {
    try {
        var users = await User.find({}, '-password');
        return res.status(200).json({ "Users": users });
    } catch (err) {
        return res.status(500).json({ message: 'Error fetching authors', error: err });
    }
};


const deleteAllUsers = async function (req, res) {
    try {
        const result = await User.deleteMany({});
        if (result.deletedCount === 0) {
            return res.status(404).json({ message: 'No users found to delete' });
        }
        return res.status(200).json({ message: 'All users deleted successfully' });
    } catch (err) {
        return res.status(500).json({ message: 'Error deleting authors', error: err });
    }
};

const getUserById = async function (req, res) {
    try {
        const username = req.params.username;
        var user = await User.findOne({ "username": username }).populate('tbrList currentReadList').select('-password');
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({
            "user": user,
            "links": {
                "ref": "User lists",
                "href": `http://localhost:3000/api/users/v1/${username}/bookLists`
            }
        });
        //TODO: improve how the hateoas is used
        //TODO: add implementation to use the link in the frontend
    } catch (err) {
        return res.status(500).json({ message: 'Error fetching user', error: err });
    }
};

const addToTBR = async function (req, res) {
    try {
        const username = req.params.username;
        const isbn = req.body.isbn;

        let user = await User.findOne({ "username": username }).populate('tbrList');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const book = await Book.findOne({ "isbn": isbn });
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        if (!user.tbrList.some(b => b.isbn === book.isbn)) {
            user.tbrList.push(book._id);
            await user.save();
            user = await user.populate('tbrList');

            return res.status(200).json(user.tbrList);
        } else {
            return res.status(400).json({ message: 'Book already in TBR list' });
        }
    } catch (err) {
        console.error('Error during addToTBR:', err);

        return res.status(500).json({ message: 'Error adding book to TBR list', error: err });
    }

};

const addToCurrentReads = async function (req, res) {
    try {
        const username = req.params.username;
        const isbn = req.body.isbn;

        let user = await User.findOne({ "username": username }).populate('currentReadList');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const book = await Book.findOne({ "isbn": isbn });
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        if (!user.currentReadList.some(b => b.isbn === book.isbn)) {
            user.currentReadList.push(book._id);
            await user.save();
            user = await user.populate('currentReadList');

            return res.status(200).json(user.currentReadList);
        } else {
            return res.status(400).json({ message: 'Book already in current read list' });
        }
    } catch (err) {
        return res.status(500).json({ message: 'Error adding book to current read list', error: err });
    }
};

const addToRead = async function (req, res) {
    try {
        const username = req.params.username;
        const isbn = req.body.isbn;

        let user = await User.findOne({ "username": username }).populate('readList');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const book = await Book.findOne({ "isbn": isbn });
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        if (!user.readList.some(b => b.isbn === book.isbn)) {
            user.readList.push(book._id);
            await user.save();
            user = await user.populate('readList');

            return res.status(200).json(user.readList);
        } else {
            return res.status(400).json({ message: 'Book already in read list' });
        }
    } catch (err) {
        console.error('Error during addToRead:', err);

        return res.status(500).json({ message: 'Error adding book to read list', error: err });
    }

};

const getTBRList = async function (req, res) {
    try {
        const username = req.params.username;
        const user = await User.findOne({ "username": username }).populate('tbrList');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.status(200).json(user.tbrList);
    } catch (err) {
        return res.status(500).json({ message: 'Error fetching TBR list', error: err });
    }
};

const getCurrentReadList = async function (req, res) {
    try {
        const username = req.params.username;
        const user = await User.findOne({ "username": username }).populate('currentReadList');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.status(200).json(user.currentReadList);
    } catch (err) {
        return res.status(500).json({ message: 'Error fetching current read list', error: err });
    }
};

const getReadList = async function (req, res) {
    try {
        const username = req.params.username;
        const user = await User.findOne({ username })
        .select('readList') // Selects only the readList field
        .populate({
            path: 'readList.book', // Path to the book in readList
            model: 'Book', // Model reference for Book
        })
        .exec();
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        return res.status(200).json(user.readList);
    } catch (err) {
        return res.status(500).json({ message: 'Error fetching read list', error: err });
    }
};

const deleteFromTBR = async function (req, res) {
    try {
        const username = req.params.username;
        const isbn = req.params.isbn;

        const user = await User.findOne({ "username": username }).populate('tbrList');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const book = await Book.findOne({ "isbn": isbn });

        console.log(isbn)

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        const bookInList = user.tbrList.some(b => b._id.equals(book._id));
        if (bookInList) {
            await user.tbrList.pull(book._id);
            await user.save();
            return res.status(200).json({ message: 'Book removed successfully', user });
        } else {
            return res.status(404).json({ message: 'Book not found in the list' });
        }

    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Error deleting book from list' });
    }

};

const deleteFromCurrentReads = async function (req, res) {
    try {
        const username = req.params.username;
        const isbn = req.params.isbn;

        const user = await User.findOne({ "username": username }).populate('currentReadList');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const book = await Book.findOne({ "isbn": isbn });

        console.log(isbn)

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        const bookInList = user.currentReadList.some(b => b._id.equals(book._id));
        if (bookInList) {
            await user.currentReadList.pull(book._id);
            await user.save();
            return res.status(200).json({ message: 'Book removed successfully', user });
        } else {
            return res.status(404).json({ message: 'Book not found in the list' });
        }

    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Error deleting book from list' });
    }

};

const deleteUser = async function (req, res) {
    try {
        const username = req.params.username;
        var deletedUser = await User.findOneAndDelete({ "username": username });
        if (!deletedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.json(deletedUser);
    } catch (err) {
        return res.status(500).json({ message: 'Error fetching user', error: err });
    }
};

const updateUser = async function (req, res) {
    try {
        var username = req.params.username;
        var updatedUser = await User.findOne({ "username": username });

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });

        }

        updatedUser.username = req.body.username;
        const password = req.body.password;
        const hashedPassword = await bcrypt.hash(password, 10);
        updatedUser.password = hashedPassword;
        updatedUser.email = req.body.email;
        updatedUser.name = req.body.name;
        updatedUser.followers = req.body.followers;
        updatedUser.bio = req.body.bio;

        await updatedUser.save();
        return res.status(201).json(updatedUser);

    } catch (err) {
        return res.status(500).json({ message: 'Error updating user', error: err });
    }
};

const patchUser = async function (req, res) {
    try {
        const username = req.params.username;
        var user = await User.findOne({ "username": username });

        if (!user) {
            return res.status(404).json({ "message": "User not found" });
        }

        user.username = (req.body.username || user.username);
        if (req.body.password) {
            const hashedPassword = await bcrypt.hash(req.body.password, 10);
            user.password = hashedPassword;
        }
        user.email = (req.body.email || user.email);
        user.name = (req.body.name || user.name);
        user.followers = (req.body.followers || user.followers);
        user.bio = (req.body.bio || user.bio);

        await user.save();
        return res.status(200).json(user);

    } catch (err) {
        return res.status(500).json({ message: 'Error updating user', error: err });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getAllUsers,
    deleteAllUsers,
    getUserById,
    addToTBR,
    addToCurrentReads,
    addToRead,
    getCurrentReadList,
    getTBRList,
    getReadList,
    deleteFromTBR,
    deleteFromCurrentReads,
    deleteUser,
    updateUser,
    patchUser
};



