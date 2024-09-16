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


module.exports = {
    registerBook,
    getBooks,
    deleteBooks,
};