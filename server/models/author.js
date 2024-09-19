var mongoose = require("mongoose");
var Schema = mongoose.Schema;

var authorSchema = new Schema({
    fullname: {
        type: String,
        required: true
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

    id: {
        type: Number,
        required: true,
        unique: true
    }
// What about image?
    
});

module.exports = mongoose.model("author", authorSchema);
