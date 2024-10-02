var mongoose = require("mongoose");
var Schema = mongoose.Schema;
const Book = require("./book");  //not used anywhere, can be removed

var bookListSchema = new Schema({

    name: {
        type: String,
        required: true,
        //how to make it unique for one user only
    },
    books: [{
        type: Schema.Types.ObjectId,
        ref: 'Book',
    }]

});

var BookList = mongoose.model('bookList', bookListSchema);
module.exports = BookList;