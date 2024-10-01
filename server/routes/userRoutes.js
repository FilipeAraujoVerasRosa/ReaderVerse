const express = require("express");
const router = express.Router();
const {
    createUser,
    getAllUsers,
    deleteAllUsers,
    getUserById,
    deleteUser,
    updateUser,
    patchUser

} = require('../controllers/userController');

const {
    createBookList,
    getAllBookLists,
    deleteAllUserLists,
    getAllUserLists,
    getList,
    updateListName,
    addBookToList

} = require("../controllers/bookListController");

//Book list routes
router.get("/bookLists", getAllBookLists); //might not be useful
router.post("/:username/bookLists", createBookList);
router.delete("/:username/bookLists", deleteAllUserLists);
router.get("/:username/bookLists", getAllUserLists);
router.get("/:username/bookLists/:_bookListsId", getList);
router.patch("/:username/bookLists/:_bookListsId", updateListName);
router.post("/:username/bookLists/:_bookListsId/books", addBookToList);

//User routes
router.post("/", createUser);
router.get("/", getAllUsers);
router.delete("/", deleteAllUsers);
router.get("/:username", getUserById);
router.delete("/:username", deleteUser);
router.put("/:username", updateUser);
router.patch("/:username", patchUser);

module.exports = router;
