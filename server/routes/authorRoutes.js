const express = require('express');
const router = express.Router();

const {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor,
  getBooksByAuthor
} = require('../controllers/authorController');



router.get('/', getAllAuthors);              
router.get('/:id', getAuthorById);          
router.post('/', createAuthor);              
router.put('/:id', updateAuthor);           
router.delete('/:id', deleteAuthor);        
router.get('/:id/books', getBooksByAuthor); 

module.exports = router;
