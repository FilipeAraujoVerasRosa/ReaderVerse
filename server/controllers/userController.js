const User = require("../models/user");

const createUser = async function (req, res) {

    try {
        var newUser = new User(req.body);
        await newUser.save();
        console.log("Saved");
        return res.status(201).json(newUser);
    } catch (err) {
        return res.status(500).json({ message: 'Error creating user', error: err });
    }

};

const getAllUsers = async function (req, res) {
    try {
        var users = await User.find();
        return res.status(200).json({ "Users": users });
    } catch (err) {
        return res.status(500).json({ message: 'Error fetching authors', error: err });
    }
};


const deleteAllUsers = async function (req, res) {
    try {
        const result = await User.deleteMany({});
        if (result.deletedCount === 0) {
            return res.status(404).json({ message: 'No users found to delete' });
        }
        return res.status(200).json({ message: 'All users deleted successfully' });
    } catch (err) {
        return res.status(500).json({ message: 'Error deleting authors', error: err });
    }
};

const getUserById = async function (req, res) {
    try {
        const username = req.params.username;
        var user = await User.findOne({ "username": username });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({
            "user": user,
            "links": {
                "ref": "User lists",
                "href": "http://localhost:3000/api/users/v1/:username/bookLists"
            }
        });
        //TODO: improve how the hateoas is used
        //TODO: add implementation to use the link in the frontend
    } catch (err) {
        return res.status(500).json({ message: 'Error fetching user', error: err });
    }
}

const deleteUser = async function (req, res) {
    try {
        const username = req.params.username;
        var deletedUser = await User.findOneAndDelete({ "username": username });
        if (!deletedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.json(deletedUser);
    } catch (err) {
        return res.status(500).json({ message: 'Error fetching user', error: err });
    }
};

const updateUser = async function (req, res) {
    try {
        var username = req.params.username;
        var updatedUser = await User.findOne({ "username": username });

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });

        }

        updatedUser.username = req.body.username;
        updatedUser.password = req.body.password;
        updatedUser.email = req.body.email;
        updatedUser.name = req.body.name;
        updatedUser.followers = req.body.followers;
        updatedUser.bio = req.body.bio;

        await updatedUser.save();
        return res.status(201).json(updatedUser);

    } catch (err) {
        return res.status(500).json({ message: 'Error updating user', error: err });
    }
};

const patchUser = async function (req, res) {
    try {
        const username = req.params.username;
        var user = await User.findOne({ "username": username });

        if (!user) {
            return res.status(404).json({ "message": "User not found" });
        }

        user.username = (req.body.username || user.username);
        user.password = (req.body.password || user.password);
        user.email = (req.body.email || user.email);
        user.name = (req.body.name || user.name);
        user.followers = (req.body.followers || user.followers);
        user.bio = (req.body.bio || user.bio);

        await user.save();
        return res.status(200).json(user);

    } catch (err) {
        return res.status(500).json({ message: 'Error updating user', error: err });
    }
};

module.exports = {
    createUser,
    getAllUsers,
    deleteAllUsers,
    getUserById,
    deleteUser,
    updateUser,
    patchUser
};