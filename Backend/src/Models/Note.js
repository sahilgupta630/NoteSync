import mongoose from "mongoose";

// 1- Create a schema
// 2- Create a Model based off that schema

const noteSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },
        content: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true   // created at, updated at
    }
);

const Note = mongoose.model("notes", noteSchema);

export default Note;