const express = require('express');
const router = express.Router();
const {
    createReview,
    getReviewsByBook,
    getReviewByUserAndBook,
    updateReview,
    getReviewsByUser,
    deleteReview
    
} = require('../controllers/reviewController');

router.get('/users/:username', getReviewsByUser);
router.get('/books/:bookIsbn', getReviewsByBook);
router.post('/users/:username/books/:bookIsbn', createReview);
router.get('/users/:username/books/:bookIsbn', getReviewByUserAndBook);
router.patch('/users/:username/books/:bookIsbn', updateReview);
router.delete('/users/:username/books/:bookIsbn', deleteReview);

module.exports = router;
