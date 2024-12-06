var mongoose = require("mongoose");
var Schema = mongoose.Schema;

var bookSchema = new Schema({

    name: {
        type: String,
        required: true,
    },

    authors: [{
        type: Schema.Types.ObjectId,
        ref: 'author',
        required: true
    }],

    isbn: {
        type: Number,
        required: true,
        unique: true,
    },

    genre: {
        type: [String],
        required: true,
    },

    image: {
        type: String
    },

    publication_date: {
        type: Date,
        required: true
    },

    synopsis: {
        type: [String],
        default: ["No synopsis available yet."]
    }

});

var Book = mongoose.model('Book', bookSchema);
module.exports = Book;