// src/pages/Destinations.jsx

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

function Destinations() {
  const destinations = [
    {
      name: "Kedarkantha",
      location: "Uttarakhand",
      image:
        "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    },
    {
      name: "Har Ki Dun",
      location: "Uttarakhand",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    },
    {
      name: "Valley of Flowers",
      location: "Uttarakhand",
      image:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    },
  ];

  return (
    <>
      
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-black text-white text-center px-6">
        <h1 className="text-7xl font-bold">Destinations</h1>

        <p className="mt-6 text-gray-300 text-xl max-w-3xl mx-auto leading-8">
          Explore the best trekking destinations across the Himalayas.
        </p>
      </section>

      {/* Destination Cards */}
      <section className="py-24 px-6 bg-gray-100">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          
          {destinations.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-60 w-full object-cover"
              />

              <div className="p-6">
                <h2 className="text-2xl font-semibold">{item.name}</h2>
                <p className="text-gray-500 mt-2">{item.location}</p>

                <button className="mt-4 bg-black text-white px-4 py-2 rounded-lg">
                  Explore
                </button>
              </div>
            </div>
          ))}

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Destinations;