const e = require("express");
const User = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const saltRounds = 10;

const Sinup = async(req,res) =>{
    try{
        const {username, email, password} = req.body;
        const existingUser = await User.findOne({email});
        if(existingUser) return res.status(400).json({message: "User already exists"});
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        const user = new User({username, email, hashedPassword});
        await user.save();
        jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '1h'}, (err, token) => {
            if(err) return res.status(500).json({message: "Token generation failed"});
            res.status(201).json({message:"User created successfully",
                token:token,
                 user: {id: user._id, username: user.username, email: user.email}});
        });
    }catch(error) {
        res.status(500).json({message: "somthing went wrong"});
    }
};

const Login = async(req,res) =>{
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if(!user) return res.status(400).json({message: "User not found"});
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid) return res.status(400).json({message: "Invalid password"});
        jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '1h'}, (err, token) => {
            if(err) return res.status(500).json({message: "Token generation failed"});
            res.json({message:"Authontication successful",
                token:token,
                 user: {id: user._id, username: user.username, email: user.email}});
        });
    } catch(error) {
        res.status(500).json({message: "somthing went wrong"});
    }
};
module.exports = {
    Sinup,  
    Login
};