const Author = require("../models/author");
const Book = require('../models/book');

const deleteAllAuthors = async function (req, res) {

    try {
        const result = await Author.deleteMany({});
        if (result.deletedCount === 0) {
            return res.status(404).json({ message: 'No authors found to delete' });
        }
        res.status(200).json({ message: 'All authors deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting authors', error: err });
    }
};

const getAllAuthors = async (req, res) => {
    try {
        const authors = await Author.find();
        res.status(200).json({ "Authors": authors });
    } catch (err) {
        res.status(500).json({ message: 'Error fetching authors', error: err });
    }
};

const getAuthorById = async (req, res) => {
    try {
        const author = await Author.findById(req.params.id);
        if (!author) {
            return res.status(404).json({ message: 'Author not found' });
        }
        res.status(200).json(author);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching author', error: err });
    }
};

const createAuthor = async (req, res) => {
    try {
        var newAuthor = new Author(req.body);
        await newAuthor.save();
        console.log("Saved");
        res.status(201).json(newAuthor);
    } catch (err) {
        res.status(500).json({ message: 'Error creating author', error: err });
    }
};

const updateAuthor = async (req, res) => {
    try {
        const updatedAuthor = await Author.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
        );
    
        if (!updatedAuthor) {
            return res.status(404).json({ message: 'Author not found' });
        }

        res.status(200).json(updatedAuthor);
    } catch (err) {
        res.status(500).json({ message: 'Error updating author', error: err });
    }
};

const deleteAuthor = async (req, res) => {
    try {
        const deletedAuthor = await Author.findByIdAndDelete(req.params.id);
        if (!deletedAuthor) {
            return res.status(404).json({ message: 'Author not found' });
        }
        res.status(200).json({ message: 'Author deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting author', error: err });
    }
};

const getBooksByAuthor = async (req, res) => {
    try {
        const authorId = req.params.id;
        const author = await Author.findById(authorId);
        if (!author) {
            return res.status(404).json({ message: 'Author not found' });
        }

        const books = await Book.find({ author: authorId });
    
        res.status(200).json(books);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching books for author', error: err });
    }
};

module.exports = {
    deleteAllAuthors,
    getAllAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor,
    getBooksByAuthor
};

