import React from "react";

function Kedarkantha() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <div className="relative">
        <img
          src="https://images.unsplash.com/photo-1549887534-1541e9326642"
          className="w-full h-[400px] object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-white text-4xl font-bold">
            Kedarkantha Trek
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto p-6">

        <h2 className="text-2xl font-semibold">Overview</h2>
        <p className="mt-3 text-gray-600">
          Kedarkantha is one of the most popular winter treks in India.
          Covered with snow, it offers breathtaking Himalayan views.
        </p>

        <div className="mt-6 grid md:grid-cols-3 gap-6">

          <div className="bg-white p-4 shadow rounded-lg">
            <h3 className="font-semibold">Duration</h3>
            <p>5-6 Days</p>
          </div>

          <div className="bg-white p-4 shadow rounded-lg">
            <h3 className="font-semibold">Difficulty</h3>
            <p>Easy to Moderate</p>
          </div>

          <div className="bg-white p-4 shadow rounded-lg">
            <h3 className="font-semibold">Best Time</h3>
            <p>Dec - April</p>
          </div>

        </div>

        <button className="mt-8 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
          Book Now
        </button>

      </div>
    </div>
  );
}

export default Kedarkantha;