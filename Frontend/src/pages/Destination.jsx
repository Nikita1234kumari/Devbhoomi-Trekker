import React from "react";

const destinations = [
  {
    id: 1,
    name: "Kedarnath",
    location: "Rudraprayag, Uttarakhand",
    image: "https://images.unsplash.com/photo-1589987607627-8a9d7e8c3f7b",
    description: "Spiritual trek with breathtaking Himalayan views.",
  },
  {
    id: 2,
    name: "Valley of Flowers",
    location: "Chamoli, Uttarakhand",
    image: "https://images.unsplash.com/photo-1593642532400-2682810df593",
    description: "A UNESCO site filled with vibrant alpine flowers.",
  },
  {
    id: 3,
    name: "Auli",
    location: "Chamoli, Uttarakhand",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    description: "Famous for skiing and snow-covered mountains.",
  },
  {
    id: 4,
    name: "Har Ki Dun",
    location: "Uttarkashi, Uttarakhand",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    description: "Ancient valley trek with scenic landscapes.",
  },
  {
    id: 5,
    name: "Chopta Tungnath",
    location: "Rudraprayag, Uttarakhand",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    description: "Mini Switzerland of India with temple trek.",
  },
  {
    id: 6,
    name: "Nag Tibba",
    location: "Tehri Garhwal",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7",
    description: "Perfect weekend trek near Mussoorie.",
  },
];

const Destinations = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      
      {/* HEADER */}
      <div className="bg-green-600 text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Explore Destinations</h1>
        <p className="mt-3 text-lg">
          Discover the most beautiful trekking destinations in Uttarakhand
        </p>
      </div>

      {/* DESTINATION GRID */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">

          {destinations.map((place) => (
            <div
              key={place.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
            >
              <img
                src={place.image}
                alt={place.name}
                className="h-56 w-full object-cover"
              />

              <div className="p-5">
                <h2 className="text-xl font-semibold">{place.name}</h2>
                <p className="text-gray-500 text-sm">{place.location}</p>

                <p className="text-gray-600 mt-3 text-sm">
                  {place.description}
                </p>

                <button className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
                  View Details
                </button>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Destinations;