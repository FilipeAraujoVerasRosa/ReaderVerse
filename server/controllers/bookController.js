const Book = require("../models/book");
const Review = require('../models/review');

const createBook = async function (req, res) {
    try {
        const book = new Book({
            ...req.body,
            synopsis: req.body.synopsis
        });
        await book.save(); 
        console.log("Saved");
        return res.status(201).json(book);

    } catch (err) {
        return res.status(500).json({ error: err.message });
    }

};

const getAllBooks = async function (req, res) {
    try {

        const { sort, fields, page = 1, limit = 6, ...filters } = req.query;

        //filter query
        
        if (filters.name) {
            filters.name = { $regex: `^${filters.name}`, $options: "i" }; // Case-insensitive, starts with 'name'
        }

        
        let query = Book.find(filters);

        query.populate("authors", "fullname");


        //use filtered query and sort it
        if (sort) {
            const sortBy = req.query.sort.split(',').join(' ');
            query = query.sort(sortBy);
        } else {
            query = query.sort("createdAt");
        }

        //use sorted query and select its fields
        if (fields) {
            const chosenFields = req.query.fields.split(',').join(' ');
            query = query.select(chosenFields);
        } else {
            query = query.select('-__v');
        }

        //paginate and retrive books
        const skip = (parseInt(page) - 1) * parseInt(limit);
        const books = await query.skip(skip).limit(parseInt(limit));

        return res.status(200).json({ "Books": books });

    } catch (err) {
        return res.status(500).json({ message: 'Error fecthing books', error: err });
    }
};

const deleteAllBooks = async function (req, res) {
    try {
        const result = await Book.deleteMany({});

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: 'No books found to delete' });
        }

        return res.status(200).json({ "message": 'All books deleted successfully' });

    } catch (err) {
        return res.status(500).json({ message: 'Error deleting books', error: err });
    }
};

const getBookById = async function (req, res) {
    try {
        const isbn = req.params.isbn;
        const book = await Book.findOne({ "isbn": isbn }).populate('authors', 'fullname').exec();

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        return res.status(200).json(book);

    } catch (err) {
        return res.status(500).json({ message: 'Error fetching book', error: err });
    }
};

const deleteBook = async function (req, res) {
    try {
        const isbn = req.params.isbn;
        const book = await Book.findOne({ isbn: isbn });

        if (!book) {
            return res.status(404).json({ "message": "Book not found" });
        }

        const deleteResult = await Review.deleteMany({ book: book._id });

        const deletedBook = await Book.deleteOne({ _id: book._id });

        if (deletedBook.deletedCount === 0) {
            return res.status(500).json({ message: 'Error deleting book' });
        }

        return res.status(200).json({
            message: 'Book deleted successfully',
            deletedReviewsCount: deleteResult.deletedCount
        });

    } catch (err) {
        return res.status(500).json({ message: 'Error deleting book', error: err });
    }
};

const updateBook = async function (req, res) {
    try {
        const isbn = req.params.isbn;
        const updatedBook = await Book.findOne({ "isbn": isbn });

        if (!updatedBook) {
            return res.status(404).json({ message: 'Book not found', error: err });
        }

        updatedBook.name = req.body.name;
        updatedBook.author = req.body.author;
        updatedBook.isbn = req.body.isbn;
        updatedBook.genre = req.body.genre;
        updatedBook.publication_date = req.body.publication_date;
        updatedBook.synopsis = req.body.synopsis || updatedBook.synopsis;

        await updatedBook.save();
        return res.status(201).json(updatedBook);

    } catch (err) {
        return res.status(500).json({ message: 'Error updating book', error: err });
    }
};

const patchBook = async function (req, res) {
    try {

        const isbn = req.params.isbn;
        const updatedBook = await Book.findOne({ "isbn": isbn });

        if (!updatedBook) {
            return res.status(404).json({ "message": "Book not found" });
        }

        updatedBook.name = (req.body.name || updatedBook.name);
        updatedBook.author = (req.body.author || updatedBook.author);
        updatedBook.isbn = (req.body.isbn || updatedBook.isbn);
        updatedBook.genre = (req.body.genre || updatedBook.genre);
        updatedBook.publication_date = (req.body.publication_date || updatedBook.publication_date);
        updatedBook.synopsis = (req.body.synopsis || updatedBook.synopsis);



        await updatedBook.save();
        return res.status(201).json(updatedBook);

    } catch (err) {
        return res.status(500).json({ message: 'Error updating book', error: err });
    }
};

module.exports = {
    createBook,
    getAllBooks,
    deleteAllBooks,
    getBookById,
    deleteBook,
    updateBook,
    patchBook
};