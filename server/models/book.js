var mongoose = require("mongoose");
var Schema = mongoose.Schema;

var bookSchema = new Schema({

    name: {
        type: String,
        required: true,
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Author', // Reference to the Author model
        required: true
    },
    isbn: {
        type: Number,
        required: true,
        unique: true,
    }

});

var Book = mongoose.model("books", bookSchema);

module.exports = Book;