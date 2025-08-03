// const dupeAdmin = [{name: 'admin', password: 'admin123'}];

const  Admin = require("mongodb");
const User = require('../models/userModel');


const Auth = async(req,res) => {
    try {
        const { name, password } = req.body;
        if (!name || !password) return res.status(400).json({ message: 'Name and password are required' });
        // const admin = await dupeAdmin.find(user => user.name === name && user.password === password);
        const admin = await Admin.findOne({ name, password });
        if (!admin) return res.status(401).json({ message: 'Invalid credentials' });
        const users = await User.find({},{ password: 0, __v: 0 });
        res.json({ message: 'Login successful', usersList: users });
    }catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};