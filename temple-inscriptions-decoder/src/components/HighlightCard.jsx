import React from "react";

const HighlightCard = ({ title, description, img, translated }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition w-80">
      {/* Original Script */}
      <img src={img} alt={title} className="h-40 w-full object-cover" />
      
      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
        
        {/* Translated Text */}
        {translated && (
          <div className="bg-gray-100 p-3 rounded text-gray-800 text-sm">
            {translated}
          </div>
        )}
      </div>
    </div>
  );
};

export default HighlightCard;
