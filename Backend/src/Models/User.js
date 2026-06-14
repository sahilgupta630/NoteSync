import mongoose from "mongoose"
import Note from "./Note.js";

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: [true, "Username is required"], 
            trim: true, 
            unique: true,
        }, 
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
        },
        password: {
            type: String,
            required: [true, "Password is required"],
        },
    }
);

const UserModel = mongoose.model("users", userSchema);   

export default UserModel;