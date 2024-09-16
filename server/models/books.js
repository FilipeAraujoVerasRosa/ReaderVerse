var mongoose = require("mongoose");
var Schema = mongoose.Schema;

var bookSchema = new Schema({

    name: {
        type: String,
        required: true,
    },
    author: {
        type: String,
        required: true,
    },
    isbn: {
        type: Number,
        required: true,
        unique: true,
    }

});

var Book = mongoose.model("book", bookSchema)

module.exports = Book;