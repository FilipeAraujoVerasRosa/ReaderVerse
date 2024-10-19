var mongoose = require("mongoose");
var Schema = mongoose.Schema;

var reviewSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },

    book: {
        type: Schema.Types.ObjectId,
        ref: 'Book',
        required: true
    },

    rating: {
        type: Number,
        min: 1,
        max: 5,
        required: true
    },

    reviewText: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        default: Date.now
    }
});

reviewSchema.index({ user: 1, book: 1 }, { unique: true });

var Review = mongoose.model("review", reviewSchema);
module.exports = Review;
