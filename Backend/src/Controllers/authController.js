import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import User from "../Models/User.js";

export async function signupManager (req, res) {
    try {
        const {username, email, password, flag} = req.body;
        if (flag) return;
        const user = await User.findOne({email});
        if (user) {
            res.status(409).json({message: "User already exists, you can login", success: false});
            return;
        }

        const newUser = new User({username, email, password});
        newUser.password = await bcrypt.hash(password, 10);
        await newUser.save();
        res.status(201).json({message: "Signup Success", success: true});
    } catch (error) {
        console.error("Error in signupManager", error);
        res.status(500).json({message: "Internal server error", success: false});
    }
}

export async function loginManager (req, res) {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email});
        const errMsg = "Auth Failed! Email or Password is incorrect";
        if (!user) {
            res.status(403).json({message: "Auth Failed! Username is incorrect or not registered", success: false});
        }

        const isPassEqual = await bcrypt.compare(password, user.password);
        if (!isPassEqual) {
            res.status(403).json({message: "Auth Failed! Password is incoorect", success: false});
        }

        const jwtToken = jwt.sign(
            {
                email: user.email,
                 _id: user._id,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "24h",
            },
        );

        res.status(200).json(
            {
                message: "Signup Success", 
                success: true,
                jwtToken, 
                email, 
                username:user.username,
            }
        );
    } catch (error) {
        console.error("Error in loginManager", error);
        res.status(500).json({message: "Internal server error", success: false});
    }
}

export async function deleteAccount (req, res) {
    try {
        const deletedAccount = await User.findByIdAndDelete(req.params.id);

        if (!deletedAccount) res.status(404).json({message: "Account not found"});
        res.status(200).json({message: "Deleted account succesfully"});
    } catch (error) {
        res.status(500).json({message: "Internal server error", error});
    }
}
