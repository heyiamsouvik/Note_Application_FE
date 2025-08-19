
import { FiEdit2, FiTrash2 } from "react-icons/fi";

const NoteCard = ({ note, onEdit, deleteNote }) => {
  return (
    <div className="bg-white p-4 sm:p-5 m-2 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
      {/* Title */}
      <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-2 truncate">
        {note.title}
      </h3>

      {/* Description */}
      <p className="text-sm sm:text-base text-gray-600 mb-4 line-clamp-3">
        {note.description}
      </p>

      {/* Actions */}
      <div className="flex items-center gap-5 mt-auto">
        <button
          onClick={() => onEdit(note)}
          className="flex items-center gap-1 text-blue-500 hover:text-blue-700 transition"
          title="Edit"
        >
          <FiEdit2 size={18} />
          <span className="hidden sm:inline text-sm font-medium">Edit</span>
        </button>
        <button
          onClick={() => deleteNote(note._id)}
          className="flex items-center gap-1 text-red-500 hover:text-red-700 transition"
          title="Delete"
        >
          <FiTrash2 size={18} />
          <span className="hidden sm:inline text-sm font-medium">Delete</span>
        </button>
      </div>
    </div>
  );
};

export default NoteCard;
