import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import TrekCard from "../components/trek/TrekCard";

function Treks() {

  const treks = [
    {
      id: 1,
      title: "Har Ki Dun Trek",
      duration: "4 Days",
      price: "5999",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
      description: "Ancient Himalayan valley trek with rivers and pine forests.",
      buttonText: "Explore"
    },
    {
      id: 2,
      title: "Kedarkantha Trek",
      duration: "5 Days",
      price: "6999",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
      description: "Beautiful winter trek with snowy mountains and forests.",
      buttonText: "Coming Soon"
    }
  ];

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gray-700 text-white text-center px-6">
        <h1 className="text-7xl font-bold">
          Explore Treks
        </h1>

        <p className="mt-6 text-gray-300 text-xl max-w-3xl mx-auto leading-8">
          Discover the most beautiful Himalayan trekking
          experiences with Devbhoomi Trekkers.
        </p>
      </section>

      {/* Trek Cards */}
      <section className="py-24 px-6 bg-gray-500">
        <div className="max-w-6xl mx-auto">

          {/* CENTERED GRID */}
          <div className="flex flex-wrap justify-center gap-10">

            {treks.map((trek) => (
              <TrekCard
                key={trek.id}
                trek={trek}
              />
            ))}

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Treks;