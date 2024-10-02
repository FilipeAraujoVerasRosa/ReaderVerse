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
router.post('/:username/:bookIsbn', createReview);
router.get('/:username/:bookIsbn', getReviewByUserAndBook);
router.patch('/:username/:bookIsbn', updateReview);
router.delete('/:username/:bookIsbn', deleteReview);

module.exports = router;
