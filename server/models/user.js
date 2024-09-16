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
    id: {
        type: Number,
        required: true,
        unique: true
    }

});


module.exports = mongoose.model("users", userSchema);