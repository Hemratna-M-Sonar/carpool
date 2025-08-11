import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {validationResult} from 'express-validator';
import User from '../models/Users.js';

const generateToken = (userId) => {
    return jwt.sign({user: {id: userId}}, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    });
};

// Register
export const register = async (req, res) => {
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({errors: errors.array()});
    }

    const {name, email, password} = req.body;

    try {
        
        let user = await User.findOne({email});
        if (user) {
            return res.status(400).json({message: 'User already exists'});
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPass = await bcrypt.hash(password, salt);

        user = new User({
            name, 
            email,
            password: hashedPass
        });

        await user.save();

        const token = generateToken(user.id);
        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });

        res.status(201).json({message: 'User registed successfully'});

    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server error');
    }
};

// Login
export const login = async (req, res) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({errors: errors.array()});
    }

    const {email, password} = req.body;

    try {
        
        let user = await User.findOne({email});
        if (!user) {
            return res.status(400).json({message: 'Invalid credentials'});
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({message: 'Invalid credentials'});
        }

        const token = generateToken(user.id);
        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000
        });

        res.json({message: "User logged in successfully"});

    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server error');
    }
};

// logout
export const logout = (req, res) => {
    res.clearCookie('token');
    res.json({message: "logged out successfully"});
};
