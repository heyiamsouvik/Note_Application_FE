import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/ContextProvider";
import { FiMenu, FiX } from "react-icons/fi";


const Navbar = ({ setQuery }) => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-blue-600 tracking-tight">
            NoteBuddy
          </Link>

          {/* Search (Desktop Only) */}
          <div className="flex-1 max-w-lg mx-6 hidden md:block">
            <input
              type="text"
              placeholder="Search notes..."
              className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition text-sm"
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {/* User Actions (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-700 transition font-medium"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="px-4 py-2 bg-green-600 text-white text-sm rounded-full hover:bg-green-700 transition font-medium"
                >
                  Signup
                </Link>
              </>
            ) : (
              <>
                <span className="text-gray-700 font-bold text-sm">{user.name}</span>
                <button
                  onClick={logout}
                  className="px-4 py-2 bg-red-500 text-white text-sm rounded-full hover:bg-red-600 transition font-medium"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Hamburger (Mobile Only) */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none"
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2 bg-white shadow-md border-t">
          

          {/* Actions */}
          <div className="flex flex-col pt-2.5 gap-2">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-700 transition font-medium text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="px-4 py-2 bg-green-600 text-white text-sm rounded-full hover:bg-green-700 transition font-medium text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Signup
                </Link>
              </>
            ) : (
              <>
                <span className="block text-gray-700 text-sm font-medium text-center">
                  Hello {user.name}!
                </span>
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="px-4 py-1 bg-red-500 text-white text-sm rounded-full hover:bg-red-600 transition font-medium text-center"
                >
                  Logout
                </button>
              </>
            )}
          </div>
          {/* Search */}
          <input
            type="text"
            placeholder="Search notes..."
            className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition text-sm"
            onChange={(e) => setQuery(e.target.value)}
          />

          
        </div>
      )}
    </nav>
  );
};

export default Navbar;
