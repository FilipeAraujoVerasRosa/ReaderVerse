const express = require("express");
const authenticateToken = require("../middleware/authenticateToken.js");
const router = express.Router();
const {
    registerUser,
    getAllUsers,
    deleteAllUsers,
    getUserById,
    addToCurrentReads,
    addToTBR,
    addToRead,
    getCurrentReadList,
    getTBRList,
    getReadList,
    deleteFromCurrentReads,
    deleteFromTBR,
    deleteUser,
    updateUser,
    patchUser,
    loginUser

} = require('../controllers/userController');

const {
    createBookList,
    deleteUserList,
    getAllBookLists,
    getAllUserLists,
    getList,
    updateListName,
    addBookToList,
    deleteBookFromList

} = require("../controllers/bookListController");

// Book list routes
router.get("/bookLists", getAllBookLists); //might not be useful
router.post("/:username/tbrList/books", authenticateToken, addToTBR);
router.post("/:username/currentReadList/books", authenticateToken, addToCurrentReads);
router.post("/:username/readList/books", authenticateToken, addToRead);
router.get("/:username/tbrList", authenticateToken, getTBRList);
router.get("/:username/currentReadList", authenticateToken, getCurrentReadList);
router.get("/:username/readList", authenticateToken, getReadList);
router.post("/:username/bookLists", authenticateToken, createBookList);
router.delete("/:username/bookLists/:_bookListsId", authenticateToken, deleteUserList);
router.delete("/:username/tbrList/:isbn", authenticateToken, deleteFromTBR);
router.delete("/:username/currentReadList/:isbn", authenticateToken, deleteFromCurrentReads);
router.get("/:username/bookLists", getAllUserLists);
router.get("/:username/bookLists/:_bookListsId", getList);
router.patch("/:username/bookLists/:_bookListsId", authenticateToken, updateListName);
router.post("/:username/bookLists/:_bookListsId/books", authenticateToken, addBookToList);
router.delete("/:username/bookLists/:_bookListsId/books/:isbn", authenticateToken, deleteBookFromList);

// User routes
router.post("/register", registerUser);
router.post("/login", loginUser)
router.get("/:username", getUserById);
router.get("/", getAllUsers);
router.delete("/", deleteAllUsers);
router.put("/:username", authenticateToken, updateUser);
router.patch("/:username",authenticateToken, patchUser);
router.delete("/:username", deleteUser);

module.exports = router;
