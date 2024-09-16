const express = require("express");
const router = express.Router();
const {
    registerUser,
    getUsers,
    deleteUsers

} = require('../controllers/userController');

router.post("/", registerUser);
router.get("/", getUsers);
router.delete("/", deleteUsers);

module.exports = router;