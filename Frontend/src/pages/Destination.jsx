import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { Link } from "react-router-dom";

function Destinations() {
  const destinations = [
    {
      id: 1,
      name: "Har Ki Dun",
      location: "Uttarakhand",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
      buttonText: "Explore",
    },
    {
      id: 2,
      name: "Kedarkantha",
      location: "Uttarakhand",
      image:
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop",
      buttonText: "Coming Soon",
    },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white text-center px-6">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold">
          Destinations
        </h1>

        <p className="mt-6 text-gray-300 text-base md:text-xl max-w-3xl mx-auto leading-7 md:leading-8">
          Explore the best trekking destinations across the Himalayas with
          Devbhoomi Trekkers.
        </p>
      </section>

      {/* Destination Cards */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gray-100">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-10">
          {destinations.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl duration-300 group"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-60 w-full object-cover group-hover:scale-110 duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {item.name}
                </h2>

                <p className="text-gray-500 mt-2 text-lg">
                  {item.location}
                </p>

                <div className="mt-6">
                  <Link
                    to={`/trek/${item.id}`}
                    className={`inline-block px-6 py-3 rounded-xl font-medium duration-300 ${item.buttonText === "Coming Soon"
                      ? "bg-gray-400 cursor-not-allowed pointer-events-none text-white"
                      : "bg-black hover:bg-green-600 text-white"
                      }`}
                  >
                    {item.buttonText}
                  </Link>
                </div>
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