import React, { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";

const Notemodel = ({ closeModel, addNote, currentNote, editNote }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (currentNote) {
      setTitle(currentNote.title);
      setDescription(currentNote.description);
    } else {
      setTitle("");
      setDescription("");
    }
  }, [currentNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentNote) {
      editNote(currentNote._id, title, description);
    } else {
      addNote(title, description);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-3">
      {/* Card */}
      <div
        className="relative bg-white/90 backdrop-blur-md rounded-2xl shadow-xl 
                      w-[90%] max-w-sm sm:max-w-md md:max-w-lg 
                      p-6 sm:p-8 
                      transform transition-all duration-300 scale-95 animate-fade-in"
      >
        {/* Close Button */}
        <button
          onClick={closeModel}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 transition"
        >
          <FiX size={22} />
        </button>

        {/* Heading */}
        <h2 className="text-xl font-semibold text-gray-800 text-center mb-5">
          {currentNote ? "Edit Note" : "Add New Note"}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-blue-400 text-base"
            />
          </div>

          {/* Description */}
          <div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write your note..."
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg 
                         resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 text-base"
              rows="4"
            ></textarea>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={closeModel}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg 
                         hover:bg-gray-300 text-sm transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 text-white rounded-lg 
                         hover:bg-blue-700 text-sm transition font-medium"
            >
              {currentNote ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Notemodel;
