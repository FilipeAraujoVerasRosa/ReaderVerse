const express = require("express");
const router = express.Router();
var mongoose = require("mongoose");
const Book = require("../models/Books");

const registerBook = async function (req, res) {

    var book = new Book(req.body);
    await book.save();
    console.log("Saved");

    res.status(201).json(book);

};

const getBooks = async function (req, res) {

    var books = await Book.find();
    res.json({ "Books": books });

};


const deleteBooks = async function (req, res) {

    var result = await Book.deleteMany({});
    res.json({ "message": "All books deleted" });

};

const getBook = async function (req, res) {

    var isbn = req.params.isbn;
    var book = await Book.findOne({ "isbn": isbn });

    if (!book) {
        return res.status(404).json({ "message": "Book not found" });
    }

    res.json(book);

};

const deleteBook = async function (req, res) {
    var isbn = req.params.isbn;
    var book = await Book.findOneAndDelete({ "isbn": isbn });

    if (!book) {
        return res.status(404).json({ "message": "Book not found" });
    }

    res.json(book);


};


const putBook = async function (req, res) {
    var isbn = req.params.isbn;
    var book = await Book.findOne({ "isbn": isbn });

    if (!book) {
        return res.status(404).json({ "message": "Book not found" });
    }

    book.author = req.body.author;
    book.name = req.body.name;
    book.isbn = req.body.isbn;

    await book.save();
    res.json(book);
}

const patchBook = async function (req, res) {
    var isbn = req.params.isbn;
    var book = await Book.findOne({ "isbn": isbn });

    if (!book) {
        return res.status(404).json({ "message": "Book not found" });
    }

    book.name = (req.body.name || book.name);
    book.author = (req.body.author || book.author);

    await book.save();
    res.json(book);
}


module.exports = {
    registerBook,
    getBooks,
    deleteBooks,
    getBook,
    deleteBook,
    putBook,
    patchBook
};