const express = require("express");
const router = express.Router();
const {
    registerBook,
    getBooks,
    deleteBooks,
    getBook,
    deleteBook,
    putBook,
    patchBook
} = require('../controllers/bookController');

router.post("/", registerBook);
router.get("/", getBooks);
router.delete("/", deleteBooks);

router.get("/:isbn", getBook);
router.delete("/:isbn", deleteBook);
router.put("/:isbn", putBook);
router.patch("/:isbn", patchBook);

module.exports = router;
