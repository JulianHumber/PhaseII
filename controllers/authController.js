const User = require('../models/User');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        
       
        const user = new User({ username, email, password });
        await user.save();

        res.status(201).json({ message: "The User registered is right now is successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.login = async (req, res) => {
    res.send("Login route is now is working");
};