import React from 'react'
import { Link } from "react-router";
import { PenSquareIcon, Trash2Icon } from "lucide-react";
import api from "../lib/axios.js";
import toast from "react-hot-toast";

import { formatDate } from "../lib/utils.js";

const NoteCard = ({ note, setNotes }) => {
    const handleDelete = async (e, id) => {
        e.preventDefault();

        if (!window.confirm("Are you sure you want to delete this note? ")) return;
        try {
            await api.delete(`/notes/${id}`);
            setNotes((prev) => prev.filter(note => note._id !== id));
            toast.success("Note deleted succesfully");
        } catch (error) {
            console.log("Error deleting note", error);
            if (error.response.status === 429) {
                toast.error(
                    "Slow down! You're creating notes too fast",
                    {
                        duration: 4000,
                    },
                );
            }
            else {
                toast.error("Failed to delete note");
            }
        }
    }
    return (
        <Link
            to={`/note/${note._id}`}
            className="card bg-slate-800/80 backdrop-blur-md hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300 border border-slate-700 hover:border-indigo-500"
        >
            <div className="card-body">
                <h3 className="card-title text-base-content">{note.title}</h3>
                <p className="card-content text-base-content/70 line-clamp-3">{note.content}</p>
                <div className="card-actions justify-between items-center mt-4">
                    <span className="text-sm text-base-content/60">{formatDate(new Date(note.createdAt))}</span>
                    <div className="flex items-center gap-1">
                        <PenSquareIcon className="size-4" />
                        <button className="btn btn-ghost btn-xs text-error" onClick={(e) => handleDelete(e, note._id)}>
                            <Trash2Icon className="size-4" />
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default NoteCard
