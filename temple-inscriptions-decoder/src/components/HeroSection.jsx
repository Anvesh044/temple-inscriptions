import React, { useState } from "react";
import banner from "../assets/banner2.jpg";

export default function HeroSection() {
  const [language, setLanguage] = useState("English");
  const [open, setOpen] = useState(false);

  const languages = ["English", "Hindi", "Tamil"];

  return (
    <section className="relative w-full flex flex-col items-center">
      {/* Banner image */}
      <div className="relative w-full h-72 rounded-3xl overflow-hidden">
        <img
          src={banner}
          alt="Banner"
          className="w-full h-full object-cover"
        />
        {/* Overlay for text */}
        <div className="absolute inset-0 bg-black/20 flex flex-col justify-center items-center px-4">
          <h2 className="text-3xl font-bold text-white text-center">
            Temple Inscriptions Decoder
          </h2>
          <p className="mt-2 text-lg text-white/80 text-center">
            Unlocking Ancient Tamil Wisdom with AI
          </p>
          <button className="mt-4 bg-white text-orange-700 px-4 py-2 rounded shadow font-semibold">
            Upload Image / Use Camera
          </button>
        </div>
      </div>

      {/* Buttons below the banner */}
      <div className="mt-6 flex flex-wrap justify-center gap-4">
        {/* Language dropdown */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="bg-gray-200 text-black px-4 py-2 rounded shadow flex items-center justify-between w-40"
          >
            {language}
            <span className="ml-2">▼</span>
          </button>

          {open && (
            <ul className="absolute mt-1 w-40 bg-white border border-gray-300 rounded shadow z-10">
              {languages.map((lang) => (
                <li
                  key={lang}
                  onClick={() => {
                    setLanguage(lang);
                    setOpen(false);
                  }}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  {lang}
                </li>
              ))}
            </ul>
          )}
        </div>

        <button className="bg-gray-200 text-black px-4 py-2 rounded shadow">
          Explore Monuments on Map
        </button>
        <button className="bg-gray-200 text-black px-4 py-2 rounded shadow">
          Chat with Heritage Bot
        </button>
      </div>
    </section>
  );
}
