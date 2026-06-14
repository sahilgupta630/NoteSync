import React from 'react'
import {Link} from "react-router";
import {PlusIcon} from "lucide-react";

const Navbar = () => {
  return (
    <header className = "bg-base-300 border-b border-base-content/10">
        <div className = "mx-auto max-w-6xl p-4">
            <div className = "flex items-center justify-between">
                <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 font-mono tracking-tight hover:scale-105 transition-transform duration-300 select-none cursor-pointer">
                    NoteSync
                </h1>
                <div className = "flex item-center gap-4">
                    <Link to = {"/create"} className = "btn btn-primary">
                      <PlusIcon className = "size-5" />
                      <span>New Note</span>
                    </Link>
                </div>
            </div>
            
        </div>

    </header>
  )
}

export default Navbar
