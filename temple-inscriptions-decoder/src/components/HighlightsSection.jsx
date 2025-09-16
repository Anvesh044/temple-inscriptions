import React from "react";
import sample1 from "../assets/sample1.jpg";
import sample2 from "../assets/sample2.jpg";
import sample3 from "../assets/sample3.jpg";

const highlights = [
  {
    img: sample1,
    title: "Chola Dynasty Grant",
    desc: "Describing a 10th-century land grant inscription from the illustrious Chola Empire.",
    translated: "A king grants land to a temple priest to maintain rituals.",
  },
  {
    img: sample2,
    title: "Pallava Royal Edict",
    desc: "An imperial royal decree from the Pallava period, offering insights into ancient governance.",
    translated: "Royal decree enforcing tax exemption for donated lands.",
  },
  {
    img: sample3,
    title: "Pandya Temple Record",
    desc: "A detailed record of temple allocations and land transactions from the Pandya kingdom.",
    translated: "Temple records mentioning gold donations and grants.",
  },
];

export default function HighlightsSection() {
  return (
    <section className="p-6">
      <h3 className="text-xl font-bold mb-2">
        See it in Action: Inscription Highlights
      </h3>
      <p className="text-gray-600 mb-6">
        Witness the transformation from ancient scripts to understandable text,
        revealing centuries of history.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {highlights.map((item, idx) => (
          <div
            key={idx}
            className="border rounded-lg overflow-hidden shadow-lg bg-white"
          >
            {/* Original Script Section */}
            <div className="bg-gray-200 p-3">
              <p className="text-sm font-semibold mb-1">Original Script</p>
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-40 object-cover rounded"
              />
            </div>

            {/* Translated Text Section */}
            <div className="p-4">
              <p className="text-sm font-semibold text-gray-700 mb-2">
                Translated Text
              </p>
              <p className="text-gray-600 text-sm italic">{item.translated}</p>
              <h4 className="mt-3 font-bold">{item.title}</h4>
              <p className="text-gray-500 text-xs">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
