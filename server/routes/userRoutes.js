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

router.post("/", createUser);
router.get("/", getAllUsers);
router.delete("/", deleteAllUsers);

router.get("/:id", getUserById);
router.delete("/:id", deleteUser);
router.put("/:id", updatedUser);
router.patch("/:id", patchUser);

module.exports = router;