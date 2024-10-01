const Book = require('../models/book');
var BookList = require('../models/bookList');
var User = require('../models/user');

const createBookList = async function (req, res) {
    try {

        const username = req.params.username;
        const user = await User.findOne({ "username": username });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const bookList = new BookList(req.body);
        await bookList.save();
        user.bookLists.push(bookList);
        await user.save();

        console.log("Saved");
        return res.status(201).json(bookList);

    } catch (err) {
        return res.status(500).json({ message: 'Error creating bookList', error: err });
    }
};

//Might not be useful later, would keep just getUserBookList
const getAllBookLists = async function (req, res) {
    try {

        const bookLists = await BookList.find();
        return res.status(200).json({ "BookLists": bookLists });

    } catch (err) {
        return res.status(500).json({ message: 'Error fetching bookLists', error: err });
    }
};

const deleteAllUserLists = async function (req, res) {
    try {

        const username = req.params.username;
        const user = await User.findOne({ "username": username });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Assuming bookLists is an array of ObjectIds
        if (user.bookLists.length === 0) {
            return res.status(404).json({ message: 'No bookLists found to delete' });
        }

        // Delete all the book lists referenced by the user
        await BookList.deleteMany({ _id: { $in: user.bookLists } });

        // Clear the bookLists reference from the user
        user.bookLists = [];
        await user.save();
        return res.status(200).json(user);

    } catch (err) {
        return res.status(500).json({ message: 'Error deleting bookLists', error: err });
    }
};

const getAllUserLists = async function (req, res) {
    try {
        const username = req.params.username;
        const user = await User.find({ "username": username }, 'bookLists').populate('bookLists');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        return res.status(200).json(user);

    } catch (err) {
        return res.status(500).json({ message: 'Error fecthing book lists', error: err.message });
    }
};

const getList = async function (req, res) {
    try {
        const username = req.params.username;
        const list = req.params._bookListsId;

        const user = await User.findOne({ "username": username }).populate('bookLists');

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const bookList = user.bookLists.find(bookList => bookList._id.toString() === list);

        if (!bookList) {
            res.status(404).json({ message: 'Book list not found' });
        }

        return res.status(200).json(bookList);

    } catch (err) {
        return res.status(500).json({ message: 'Error fetching the list', error: err });
    }
};

const updateListName = async function (req, res) {
    try {
        console.log(req.params);
        const username = req.params.username;
        const list = req.params._bookListsId;

        const user = await User.findOne({ "username": username }).populate('bookLists');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const updatedList = user.bookLists.find(bookList => bookList._id.toString() === list);
        console.log(updatedList);

        updatedList.name = req.body.name;
        await updatedList.save();

        return res.status(200).json(updatedList);

    } catch (err) {
        return res.status(500).json({ message: 'Error fetching the list', error: err });
    }
};

const addBookToList = async function (req, res) {
    try {
        const username = req.params.username;
        const list = req.params._bookListsId;
        const isbn = req.body.isbn;
        console.log()

        const user = await User.findOne({ "username": username }).populate('bookLists');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const bookList = user.bookLists.find(bookList => bookList._id.toString() === list);

        if (!bookList) {
            return res.status(404).json({ message: 'Book list not found' });
        }

        const book = await Book.findOne({ "isbn": isbn });

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });

        } else if (!bookList.books.includes(isbn)) {
            bookList.books.push(isbn);
            await bookList.save();
            await user.bookLists.save();

            return res.status(200).json(bookList);

        } else {
            return res.status(404).json({ error: 'Book already included' })
        }

    } catch (err) {
        return res.status(500).json({ message: 'Error updating the list', error: err });
    }
}


module.exports = {
    createBookList,
    getAllBookLists,
    deleteAllUserLists,
    getAllUserLists,
    getList,
    updateListName,
    addBookToList,

};