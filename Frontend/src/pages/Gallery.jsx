// src/pages/Gallery.jsx

import Navbar from "../components/common/Navbar.jsx";

const images = [
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
];

export default function Gallery() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-3xl font-bold text-center mb-8">
          Trek Gallery 📸
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl shadow-lg hover:scale-105 transition duration-300"
            >
              <img
                src={img}
                alt="trek"
                className="w-full h-64 object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}