const userModel = require('../models/userModel');

// Get all users
const getUsers = async (req, res) => {
    try {
        const users = await userModel.getAllUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create new user
const addUser = async (req, res) => {
    const { name, email, password, role } = req.body;
    try {
        const newUser = await userModel.createUser(name, email, password, role);
        res.status(201).json({ message: 'User created', user: newUser });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getUsers, addUser };