var mongoose = require("mongoose");
var Schema = mongoose.Schema;

var userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true,
    },

    password: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    name: {
        type: String,
        required: true
    },

    followers: {
        type: Number,
        default: 0,
        required: true
    },

    bio: {
        type: String
    },

    readList: [
        {
            date: {
                type: Date,
                default: Date.now
            },
            book: {
                type: Schema.Types.ObjectId,
                ref: 'Book'
            }
        }
    ],

    currentReadList: [{
        type: Schema.Types.ObjectId,
        ref: 'Book'
    }],

    tbrList: [{
        type: Schema.Types.ObjectId,
        ref: 'Book'
    }],

    bookLists: [{
        type: Schema.Types.ObjectId,
        ref: 'bookList'
    }],

    isAdmin: { 
        type: Boolean, 
        default: false
    }

});

var User = mongoose.model('user', userSchema);
module.exports = User;