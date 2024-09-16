const express = require("express");
const router = express.Router();
const {
    registerBook,
    getBooks,
    deleteBooks,
} = require('../controllers/bookController');

router.post("/", registerBook);
router.get("/", getBooks);
router.delete("/", deleteBooks);

module.exports = router;
