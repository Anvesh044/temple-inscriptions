// src/pages/MonumentDetail.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react"; // ✅ icons
import placeholder from "../assets/placeholder.jpg";

// ====== Local Image Imports ======
// Brihadeeswar
import briBanner from "../assets/monuments/brihadeeswar/banner44.jpg";
import briGallery1 from "../assets/monuments/brihadeeswar/gallery1.jpg";
import briGallery2 from "../assets/monuments/brihadeeswar/gallery2.jpg";
import briGallery3 from "../assets/monuments/brihadeeswar/gallery3.jpg";
import briGallery4 from "../assets/monuments/brihadeeswar/gallery4.jpg";
import briInsc1 from "../assets/monuments/brihadeeswar/insc1.jpg";
import briInsc2 from "../assets/monuments/brihadeeswar/insc2.jpg";
import briInsc3 from "../assets/monuments/brihadeeswar/insc3.jpg";

// Shore Temple
import shoreBanner from "../assets/monuments/shore/banner4.jpg";
import shoreGallery1 from "../assets/monuments/shore/gallery11.jpg";
import shoreGallery2 from "../assets/monuments/shore/gallery22.jpg";
import shoreGallery3 from "../assets/monuments/shore/gallery33.jpg";
import shoreInsc1 from "../assets/monuments/shore/insc11.jpg";
import shoreInsc2 from "../assets/monuments/shore/insc22.jpg";

// ====== Monument Data ======
const monumentExamples = [
  {
    id: 1,
    name: "Brihadeeswar Temple",
    image: briBanner,
    overview: [
      { label: "Dynasty", value: "Chola Dynasty" },
      { label: "Built", value: "1010 CE" },
      { label: "Language", value: "Tamil, Sanskrit" },
      { label: "Region", value: "Thanjavur, Tamil Nadu" },
    ],
    gallery: [briGallery1, briGallery2, briGallery3, briGallery4],
    inscriptions: [
      {
        title: "Royal Orders of Rajaraja Chola",
        text: "The inscriptions detail land donations, temple construction, and military conquests during Rajaraja’s reign.",
        image: briInsc1,
      },
      {
        title: "Temple Management Records",
        text: "Inscribed records describe how temple administration and rituals were managed.",
        image: briInsc2,
      },
      {
        title: "Cultural Contributions",
        text: "Inscriptions highlight contributions towards art, dance, and music in temple festivities.",
        image: briInsc3,
      },
    ],
  },
  {
    id: 2,
    name: "Shore Temple",
    image: shoreBanner,
    overview: [
      { label: "Dynasty", value: "Pallava Dynasty" },
      { label: "Built", value: "8th Century CE" },
      { label: "Language", value: "Sanskrit, Tamil" },
      { label: "Region", value: "Mahabalipuram, Tamil Nadu" },
    ],
    gallery: [shoreGallery1, shoreGallery2, shoreGallery3],
    inscriptions: [
      {
        title: "Pallava Maritime Glory",
        text: "Inscriptions emphasize the naval strength and maritime trade of the Pallava rulers.",
        image: shoreInsc1,
      },
      {
        title: "Religious Dedications",
        text: "The temple inscriptions dedicate the shrine to Lord Shiva and Vishnu.",
        image: shoreInsc2,
      },
    ],
  },
];

export default function MonumentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const monument =
    monumentExamples.find((m) => String(m.id) === String(id)) ||
    monumentExamples[0];

  const handleImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = placeholder;
  };

  const goToMonument = (newId) => {
    navigate(`/monument/${newId}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Monument Banner with Prev/Next Buttons */}
      <div className="relative w-full h-[500px] rounded-3xl overflow-hidden shadow-lg">
        <img
          src={monument.image}
          alt={monument.name}
          onError={handleImgError}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center px-4">
            {monument.name}
          </h1>
        </div>

        {/* Prev Button */}
        <button
          onClick={() =>
            goToMonument(
              monument.id === 1 ? monumentExamples.length : monument.id - 1
            )
          }
          className="absolute left-6 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full shadow-lg transition"
        >
          <ChevronLeft size={28} />
        </button>

        {/* Next Button */}
        <button
          onClick={() =>
            goToMonument(
              monument.id === monumentExamples.length ? 1 : monument.id + 1
            )
          }
          className="absolute right-6 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full shadow-lg transition"
        >
          <ChevronRight size={28} />
        </button>
      </div>

      {/* Overview */}
      <section className="mt-8">
        <h2 className="text-2xl font-bold text-orange-700 mb-4">Overview</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {monument.overview.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition"
            >
              <span className="text-orange-700 font-bold">{item.label}</span>
              <span className="text-gray-700">{item.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="mt-8">
        <h2 className="text-2xl font-bold text-orange-700 mb-4">Photo Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {monument.gallery.map((src, idx) => (
            <div
              key={idx}
              className="h-36 md:h-44 w-full overflow-hidden rounded-xl shadow-md"
            >
              <img
                src={src}
                alt={`${monument.name} gallery ${idx + 1}`}
                onError={handleImgError}
                className="w-full h-full object-cover transform hover:scale-105 transition"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Inscriptions */}
      <section className="mt-8">
        <h2 className="text-2xl font-bold text-orange-700 mb-4">
          Famous Inscriptions
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {monument.inscriptions.map((insc, idx) => (
            <article
              key={idx}
              className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition flex flex-col"
            >
              <div className="h-40 w-full overflow-hidden rounded-lg mb-3">
                <img
                  src={insc.image}
                  alt={insc.title}
                  onError={handleImgError}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-lg text-orange-700">{insc.title}</h3>
              <p className="text-gray-600 mt-2 text-sm">{insc.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
