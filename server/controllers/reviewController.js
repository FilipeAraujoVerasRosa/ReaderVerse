const Review = require('../models/review');
const Book = require('../models/book');
const User = require('../models/user');

const getReviewsByUser = async (req, res) => {
    const { username } = req.params;
    try {
        const user = await User.findOne({ username: username });
        console.log('Fetching reviews for user:', username);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const reviews = await Review.find({ user: user._id })
        .populate('book', 'name'); 

        res.status(200).json(reviews);
    } catch (error) {
        console.error('Error during fetch:', error);
        res.status(500).json({ message: 'Error fetching reviews', error: error });
    }
};

const getReviewsByBook = async (req, res) => {
    const { bookIsbn } = req.params;
    try {
        const book = await Book.findOne({ isbn: bookIsbn });
        console.log('Fetching reviews for book:', book.name);
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        const reviews = await Review.find({ book: book._id })
        .populate('user', 'username'); 

        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching reviews', error: error });
    }
};

const createReview = async (req, res) => {
    const { username, bookIsbn } = req.params;
    const { rating, reviewText } = req.body;
    try {
       
        const book = await Book.findOne({ isbn: bookIsbn });
        const user = await User.findOne({ username: username });
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        } else if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const review = new Review({
            user: user._id,
            book: book._id,
            rating,
            reviewText
        });

        await review.save();
        res.status(201).json(review);
    } catch (error) {
        if (error.code === 11000) {
            res.status(400).json({ message: "User has already reviewed this book." }); //ok or not??
        } else {
            res.status(500).json({ message: 'Error creating review', error: error });
        }
    }
};

const getReviewByUserAndBook = async (req, res) => {
    const { username, bookIsbn } = req.params;
    console.log('what on earth', username);
    try {
        const book = await Book.findOne({ isbn: bookIsbn });
        const user = await User.findOne({ username: username });
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        } else if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const review = await Review.findOne({ user: user._id, book: book._id }).populate('user', 'username name').populate('book', 'name');
        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        res.status(200).json(review);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching review', error: error });
    }
};

const updateReview = async (req, res) => {
    const { username, bookIsbn } = req.params;
    const { rating, reviewText } = req.body;
    try {
        const book = await Book.findOne({ isbn: bookIsbn });
        const user = await User.findOne({ username: username });

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        } else if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const review = await Review.findOne({ user: user._id, book: book._id });

        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        review.rating = (rating || review.rating);
        review.reviewText = (reviewText || review.reviewText);

        await review.save();
        res.status(201).json(review);
    } catch (error) {
        res.status(500).json({ message: 'Error patching review', error: error });
    }
};

const deleteReview = async (req, res) => {
    const { username, bookIsbn } = req.params;
    try {
        const book = await Book.findOne({ isbn: bookIsbn });
        const user = await User.findOne({ username: username });

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        } else if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const review = await Review.findOneAndDelete({ user: user._id, book: book._id });

        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        res.status(200).json({ message: 'Review deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting review', error: error });
    }
};

module.exports = {
    createReview,
    getReviewsByBook,
    getReviewByUserAndBook,
    getReviewsByUser,
    updateReview,
    deleteReview
};
