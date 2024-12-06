const Book = require('../models/book');
var BookList = require('../models/bookList');
var User = require('../models/user');

const createBookList = async function (req, res) {
    try {

        const username = req.params.username;
        const { name } = req.body;

        if (!name || name.trim() === "") {
            return res.status(400).json({ message: "Booklist name cannot be empty" });
        }

        const user = await User.findOne({ "username": username }).populate('bookLists');
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        console.log(req.body);

        const duplicate = user.bookLists.some((bookList) => bookList.name === name);

        if (duplicate) {
            return res.status(400).json({ message: 'A booklist with this name already exists.' });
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

const deleteUserList = async function (req, res) {
    try {
        const username = req.params.username;
        const listId = req.params._bookListsId;

        const user = await User.findOne({ "username": username }).populate('bookLists');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const bookList = await BookList.findOneAndDelete({"_id": listId});
        if (!bookList) {
            return res.status(404).json({ message: 'Book list not found' });
        }
        await user.bookLists.pull(bookList._id);
        await user.save();
        return res.status(200).json(user);

    } catch (err) {
        return res.status(500).json({ message: 'Error deleting bookLists', error: err });
    }
};

const getAllUserLists = async function (req, res) {
    try {
        const username = req.params.username;
        const user = await User.find({ "username": username }, 'bookLists')
            .populate({
                path: 'bookLists',     // First populate the bookLists
                populate: {
                    path: 'books'      // Then populate the books inside each bookList
                }
            });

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
        const listId = req.params._bookListsId;

        const user = await User.findOne({ "username": username }).populate('bookLists');

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        let bookList = user.bookLists.find(bookList => bookList._id.toString() === listId);

        if (!bookList) {
            return res.status(404).json({ message: 'Book list not found' });
        }

        bookList = await BookList.findById(listId)
        .populate({
            path: 'books',         
            populate: {
                path: 'authors',    
                model: 'author'     
            }
        });
        return res.status(200).json(bookList);

    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Error fetching the list', error: err });
    }
};

const updateListName = async function (req, res) {
    try {
        console.log(req.params);
        const username = req.params.username;
        const listId = req.params._bookListsId;
        const newName = req.body.name;

        if (!newName || newName.trim() === "") {
            return res.status(400).json({ message: "Booklist name cannot be empty" });
        }

        const user = await User.findOne({ "username": username }).populate('bookLists');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const updatedList = user.bookLists.find(bookList => bookList._id.toString() === listId);
        console.log(updatedList);

        const duplicate = user.bookLists.some((bookList) => bookList.name === newName);

        if (duplicate) {
            return res.status(400).json({ message: 'A booklist with this name already exists.' });
        }

        updatedList.name = newName;
        await updatedList.save();

        return res.status(200).json(updatedList);

    } catch (err) {
        return res.status(500).json({ message: 'Error fetching the list', error: err });
    }
};

const addBookToList = async function (req, res) {
    try {
        const username = req.params.username;
        const listId = req.params._bookListsId;
        const isbn = req.body.isbn;
        console.log(username, listId, isbn);

        const user = await User.findOne({ "username": username }).populate('bookLists');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        let bookList = user.bookLists.find(bookList => bookList._id.toString() === listId);

        if (!bookList) {
            return res.status(404).json({ message: 'Book list not found' });
        }

        const book = await Book.findOne({ "isbn": isbn });

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });

        } else if (!bookList.books.includes(book._id)) {
            bookList.books.push(book._id);
            await bookList.save();
            await user.save();

            bookList = await BookList.findById(listId)
            .populate({
                path: 'books',         
                populate: {
                    path: 'authors',    
                    model: 'author'     
            }
            });

            return res.status(201).json(bookList);

        } else {
            return res.status(404).json({ error: 'Book already included' })
        }

    } catch (err) {
        return res.status(500).json({ message: 'Error while adding book to the list', error: err });
    }
};

const deleteBookFromList = async function (req, res) {
    try {

        const username = req.params.username;
        const listId = req.params._bookListsId;
        const isbn = req.params.isbn;

        const user = await User.findOne({ "username": username }).populate('bookLists');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }


        const bookList = user.bookLists.find(bookList => bookList._id.toString() === listId);

        if (!bookList) {
            return res.status(404).json({ message: 'Book list not found' });
        }

        const book = await Book.findOne({ "isbn": isbn });

        console.log(isbn)

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        if (bookList.books.includes(book._id)) {
            await bookList.books.pull(book._id);
            await bookList.save();
            return res.status(200).json({ message: 'Book removed successfully', bookList });
        } else {
            return res.status(404).json({ message: 'Book not found in the list' });
        }
       
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Error deleting book from list' });
    }
}


module.exports = {
    createBookList,
    deleteUserList,
    getAllBookLists,
    getAllUserLists,
    getList,
    updateListName,
    addBookToList,
    deleteBookFromList

};