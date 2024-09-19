const express = require("express");
const router = express.Router();
var mongoose = require("mongoose");
const User = require("../models/user");

const registerUser = async function (req, res) {

    var user = new User(req.body);
    await user.save();
    console.log("Saved");

    res.status(201).json(user);

};

const getUsers = async function (req, res) {

    var users = await User.find();
    res.json({ "Users": users });

};


const deleteUsers = async function (req, res) {

    var result = await User.deleteMany({});
    res.json({ "message": "All users deleted" });

};

const getUser = async function (req, res) {
    var username = req.params.username;
    var user = await User.findOne(username);

    if (!user) {
        res.status(404).json({ "message": "Book not found" });
    }

    res.json(user);
}

const deleteUser = async function (req, res) {
    var username = req.params.username;
    var user = await User.findOneAndDelete(username);

    res.json(user);
};

const putUser = async function (req, res) {
    var username = req.params.username;
    var user = await User.findOne(username);

    if (!user) {
        return res.status(404).json({ "message": "User not found" });

    }

    user.username = req.body.username;
    user.password = req.body.password;
    user.email = req.body.email;
    user.name = req.body.name;
    user.followers = req.body.followers;
    user.bio = req.body.bio;

    await user.save();
    res.json(user);

};

const patchUser = async function (req, res) {
    var username = req.params.username;
    var user = await User.findOne(username);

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
    res.json(user);
};

module.exports = {
    registerUser,
    getUsers,
    deleteUsers,
    getUser,
    deleteUser,
    putUser,
    patchUser
};