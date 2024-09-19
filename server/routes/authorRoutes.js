const express = require('express');
const router = express.Router();

const {
    getAllAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor,
    getBooksByAuthor,
    deleteAllAuthors
} = require('../controllers/authorController');


router.delete('/', deleteAllAuthors)
router.get('/', getAllAuthors);              
router.get('/:id', getAuthorById);          
router.post('/', createAuthor);              
router.put('/:id', updateAuthor);           
router.delete('/:id', deleteAuthor);        
router.get('/:id/books', getBooksByAuthor); 

module.exports = router;
