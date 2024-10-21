var mongoose = require("mongoose");
var Schema = mongoose.Schema;

var authorSchema = new Schema({
    fullname: {
        type: String,
        required: true,
        unique: true
    },

    birthdate: {
        type: Date,
        required: true
    },

    deathdate: {
        type: Date,
        default: null
    },

    bio: {
        type: String,
        required: true
    },

    books: [{
        type: Schema.Types.ObjectId,
        ref: 'Book'
    }]
    // What about image?

});

const Author = mongoose.model('author', authorSchema);
module.exports = Author;
