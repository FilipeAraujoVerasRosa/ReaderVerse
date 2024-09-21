var mongoose = require("mongoose");
var Schema = mongoose.Schema;

var bookSchema = new Schema({

    name: {
        type: String,
        required: true,
    },
    author: {
        type: mongoose.Schema.Types.Number,
        ref: 'Author', // Reference to the Author model
        required: true
    },
    isbn: {
        type: Number,
        required: true,
        unique: true,
    },
    genre: {
        type: [String],
        required: true,
    },
    publication_date: {
        type: Date,
        required: true
    }

});

var Book = mongoose.model("books", bookSchema);

module.exports = Book;