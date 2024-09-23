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
        required: true
    },

    bio: {
        type: String
    },

    bookLists: [{
        type: Schema.Types.ObjectId,
        ref: 'bookList',
    }]

});

var User = mongoose.model('user', userSchema);
module.exports = User;