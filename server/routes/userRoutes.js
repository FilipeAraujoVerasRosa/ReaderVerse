const express = require("express");
const router = express.Router();
const {
    registerUser,
    getUsers,
    deleteUsers,
    getUser,
    deleteUser,
    putUser,
    patchUser

} = require('../controllers/userController');

router.post("/", registerUser);
router.get("/", getUsers);
router.delete("/", deleteUsers);
router.get("/:id", getUser);
router.delete("/:id", deleteUser);
router.put("/:id", putUser);
router.patch("/:id", patchUser);

module.exports = router;