import React from "react";
import { FaSearch, FaUserCircle } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const links = [
    { name: "Home", path: "/" },
    { name: "Scan", path: "/scan" },
    { name: "Map", path: "/map" },
    { name: "Chatbot", path: "/chatbot" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="w-full bg-orange-800 text-white shadow-lg px-6 py-3 flex items-center justify-between">
      {/* Left side: Logo */}
      <h1 className="font-bold text-xl">TempleInscriptionsDecoder</h1>

      {/* Center: Navigation links */}
      <div className="hidden md:flex space-x-6 mx-6 flex-1 justify-center">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              isActive
                ? "font-bold text-white hover:text-gray-200"
                : "text-white hover:text-gray-200"
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>

      {/* Right side: Search bar + Profile */}
      <div className="flex items-center space-x-3 max-w-xl w-full md:w-auto">
        <div className="relative w-full md:w-64">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search inscriptions or monuments..."
            className="w-full pl-10 pr-3 py-2 rounded-full text-black border-2 border-gray-300 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* User icon with link to profile page */}
        <NavLink to="/profile">
          <FaUserCircle size={28} className="text-white cursor-pointer" />
        </NavLink>
      </div>
    </nav>
  );
}
