import React from "react";
import { Camera, Languages, MessageSquare, Map, Landmark } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const items = [
    { name: "Scan and Translate", icon: <Camera size={20} />, path: "/scan" },
    
    { name: "Heritage Chats", icon: <MessageSquare size={20} />, path: "/chatbot" },
    { name: "Inscription Map", icon: <Map size={20} />, path: "/map" },
    { name: "Monument Details", icon: <Landmark size={20} />, path: "/monument/1" },
  ];

  return (
    <aside className="w-60 bg-gradient-to-b from-orange-100 to-orange-50 min-h-screen p-6 shadow-xl rounded-tr-3xl rounded-br-3xl">
      {/* Sidebar heading */}
      <h2 className="text-xl font-bold text-orange-800 mb-6 text-center">
        Explore
      </h2>

      {/* Sidebar navigation items */}
      <ul className="space-y-4">
        {items.map((item, idx) => (
          <li key={idx}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 p-3 rounded-xl shadow transition duration-300 group 
                ${isActive ? "bg-orange-200 text-orange-800 font-bold" : "bg-white hover:bg-orange-100"}`
              }
            >
              <div className="text-orange-600 group-hover:text-orange-800">
                {item.icon}
              </div>
              <span className="font-semibold text-gray-800 group-hover:text-orange-700">
                {item.name}
              </span>
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Fun footer effect */}
      <div className="mt-10 text-center text-orange-600 font-bold opacity-70 animate-bounce">
        🏺 Heritage Awaits
      </div>
    </aside>
  );
}
