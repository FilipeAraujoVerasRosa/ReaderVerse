const User = require("../models/user");
const BookList = require('../models/bookList');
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
            console.log(adminSecret);
            console.log(process.env.ADMIN_SECRET);
            return res.status(400).json({ message: 'Invalid secret for admin registration.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const isAdmin = adminSecret === process.env.ADMIN_SECRET;

        const tbrList = new BookList({ name: "To Be Read", books: [] });
        const currentReadList = new BookList({ name: "Currently Reading", books: [] });
        
        await tbrList.save();
        await currentReadList.save();

        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            name,
            isAdmin,
            bookLists: [ currentReadList._id, tbrList._id]
        });
        await newUser.save();

        console.log("User registered successfully!");
        return res.status(201).json({ 
            message: isAdmin ? 'Admin registered successfully!' : 'User registered successfully!',
            user: newUser 
        });

    } catch (err) {
        console.log(err);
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
        var user = await User.findOne({ "username": username }).select('-password');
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
    deleteUser,
    updateUser,
    patchUser
};



