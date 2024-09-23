const express = require("express");
const router = express.Router();
const {
    createBook,
    getAllBooks,
    deleteAllBooks,
    getBookById,
    deleteBook,
    updateBook,
    patchBook

} = require('../controllers/bookController');

router.post("/", createBook);
router.get("/", getAllBooks);
router.delete("/", deleteAllBooks);

router.get("/:isbn", getBookById);
router.delete("/:isbn", deleteBook);
router.put("/:isbn", updateBook);
router.patch("/:isbn", patchBook);

module.exports = router;
