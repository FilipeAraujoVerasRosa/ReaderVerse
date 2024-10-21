const express = require('express');
const router = express.Router();

const {
    getAllAuthors,
    getAuthorById,
    getAuthorByName,
    createAuthor,
    updateAuthor,
    updateAuthorByName,
    deleteAuthor,
    getBooksByAuthor,
    addNewBookToAuthor,
    addExistingBookToAuthor,
    getBook,
    deleteAllAuthors,
    deleteBook
} = require('../controllers/authorController');

router.patch('/name/:_fullname', updateAuthorByName);
router.get('/', getAllAuthors);
router.get('/name/:_fullname', getAuthorByName);
router.get('/:_id', getAuthorById);
router.post('/', createAuthor);
router.put('/:_id', updateAuthor);
router.delete('/:_id', deleteAuthor);
router.get('/:_id/books', getBooksByAuthor);
router.post('/:_id/books', addNewBookToAuthor);
router.post('/:_authorId/books/:_bookId', addExistingBookToAuthor);
router.get('/:_authorId/books/:_bookId', getBook);
router.delete('/', deleteAllAuthors);
router.delete('/:_authorId/books/:_bookId', deleteBook)

module.exports = router;
