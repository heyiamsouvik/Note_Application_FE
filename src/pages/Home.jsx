import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Notemodel from "../components/Notemodel";
import axios from "axios";
import NoteCard from "../components/NoteCard";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiPlusCircle } from "react-icons/fi";
import { useAuth } from "../context/ContextProvider"; 

const Home = () => {
  const { notes, setNotes } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState(null);
  const [query, setQuery] = useState("");
  const [filterNotes, setFilterNotes] = useState([]);

  useEffect(() => {
    fetchNotes();
  }, []);

  useEffect(() => {
    setFilterNotes(
      notes.filter(
        (note) =>
          note.title.toLowerCase().includes(query.toLowerCase()) ||
          note.description.toLowerCase().includes(query.toLowerCase())
      )
    );
  }, [query, notes]);

  const fetchNotes = async () => {
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/note`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setNotes(data.notes); 
    } catch (error) {
      console.log(error);
    }
  };

  const closeModel = () => {
    setIsModalOpen(false);
    setCurrentNote(null);
  };

  const onEdit = (note) => {
    setCurrentNote(note);
    setIsModalOpen(true);
  };

  const deleteNote = async (id) => {
    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_API_URL}/note/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.data.success) {
        toast.success("Note deleted");
        fetchNotes();
      }
    } catch (error) {
      toast.error("Can't Delete Note");
      console.log(error);
    }
  };

  const addNote = async (title, description) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/note/add`,
        { title, description },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.data.success) {
        toast.success("Note Added");
        closeModel();
        fetchNotes();
      }
    } catch (error) {
      toast.error("error");
      console.log(error);
    }
  };

  const editNote = async (id, title, description) => {
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_API_URL}/note/${id}`,
        { title, description },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.data.success) {
        toast.success("Note Edited");
        closeModel();
        fetchNotes();
      }
    } catch (error) {
      console.log(error);
      toast.error("Edit Unsucessfull");
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Navbar */}
      <Navbar setQuery={setQuery} />

      {/* Notes Grid */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        {filterNotes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filterNotes.map((note) => (
              <NoteCard
                key={note._id}
                deleteNote={deleteNote}
                note={note}
                onEdit={onEdit}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-16 w-16 mb-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 12h6m-6 4h6m2 4H7a2 2 0 01-2-2V6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v12a2 2 0 01-2 2z"
              />
            </svg>
            <p className="text-lg font-medium">No notes found</p>
            <p className="text-sm">Start by adding a new note</p>
          </div>
        )}
      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed right-6 bottom-6 bg-teal-500 hover:bg-teal-600 text-white p-4 rounded-full shadow-lg transition-all duration-300"
      >
        <FiPlusCircle size={28} />
      </button>

      {/* Modal */}
      {isModalOpen && (
        <Notemodel
          closeModel={closeModel}
          addNote={addNote}
          currentNote={currentNote}
          editNote={editNote}
        />
      )}
    </div>
  );
};

export default Home;
