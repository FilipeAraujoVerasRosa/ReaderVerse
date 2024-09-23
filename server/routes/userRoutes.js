const express = require("express");
const router = express.Router();
const {
    createUser,
    getAllUsers,
    deleteAllUsers,
    getUserById,
    deleteUser,
    updatedUser,
    patchUser

} = require('../controllers/userController');

const {
    createBookList,
    getAllBookLists,
    deleteAllUserLists,
    getAllUserLists,
    updateListName

} = require("../controllers/bookListController");

//Book list routes
router.get("/bookLists", getAllBookLists); //might not be useful
router.post("/:username/bookLists", createBookList);
router.delete("/:username/bookLists", deleteAllUserLists);
router.get("/:username/bookLists", getAllUserLists);
router.patch("/:username/bookLists/:bookListId", updateListName);

//User routes
router.post("/", createUser);
router.get("/", getAllUsers);
router.delete("/", deleteAllUsers);
router.get("/:username", getUserById);
router.delete("/:username", deleteUser);
router.put("/:username", updatedUser);
router.patch("/:username", patchUser);

module.exports = router;
