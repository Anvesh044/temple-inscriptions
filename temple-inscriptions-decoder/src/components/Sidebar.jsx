import React from "react";
import {
  Camera,
  Languages,
  MessageSquare,
  Map,
  Landmark,
} from "lucide-react";

export default function Sidebar() {
  const items = [
    { name: "Scan Inscriptions", icon: <Camera size={20} /> },
    { name: "Translation Results", icon: <Languages size={20} /> },
    { name: "Heritage Chats", icon: <MessageSquare size={20} /> },
    { name: "Inscription Map", icon: <Map size={20} /> },
    { name: "Monument Details", icon: <Landmark size={20} /> },
  ];

  return (
    <aside className="w-60 bg-gradient-to-b from-orange-100 to-orange-50 min-h-screen p-6 shadow-xl rounded-tr-3xl rounded-br-3xl">
      <h2 className="text-xl font-bold text-orange-800 mb-6 text-center">
        
      </h2>
      <ul className="space-y-4">
        {items.map((item, idx) => (
          <li
            key={idx}
            className="flex items-center space-x-3 p-3 rounded-xl bg-white shadow hover:shadow-lg transform hover:scale-105 transition duration-300 cursor-pointer group"
          >
            <div className="text-orange-600 group-hover:text-orange-800">
              {item.icon}
            </div>
            <span className="font-semibold text-gray-800 group-hover:text-orange-700">
              {item.name}
            </span>
          </li>
        ))}
      </ul>

      {/* Optional footer or fun effect */}
      <div className="mt-10 text-center text-orange-600 font-bold opacity-70 animate-bounce">
    
      </div>
    </aside>
  );
}
