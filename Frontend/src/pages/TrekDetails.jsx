import Navbar from "../components/common/Navbar.jsx";
import Footer from "../components/common/Footer.jsx";
import { useParams, Link } from "react-router-dom";

// 🔥 Multiple trek data add kiya
const trekData = {
  1: {
    title: "Har Ki Dun",
    price: "5999",
    duration: "4 Days",
    altitude: "12,500 ft",
    location: "Uttarakhand",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    description:
      "Har Ki Dun is a beautiful valley trek in Uttarakhand known for its scenic views, alpine forests, and peaceful campsites."
  },
  2: {
    title: "Kedarkantha",
    price: "6999",
    duration: "5 Days",
    altitude: "12,500 ft",
    location: "Uttarakhand",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    description:
      "Kedarkantha Trek is one of the most popular winter treks in India with snow-covered trails and stunning summit views."
  }
};

function TrekDetails() {
  const { id } = useParams();

  const trek = trekData[id];

  if (!trek) {
    return (
      <div className="h-screen flex items-center justify-center text-5xl font-bold">
        Trek Not Found
      </div>
    );
  }

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24">
        <div className="h-[75vh] relative">
          <img
            src={trek.image}
            alt={trek.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/50 flex items-center">
            <div className="max-w-7xl mx-auto px-6 text-white">
              <h1 className="text-5xl md:text-7xl font-bold">
                {trek.title}
              </h1>

              <div className="flex flex-wrap gap-8 mt-8 text-lg md:text-xl">
                <p>
                  Duration:
                  <span className="font-semibold"> {trek.duration}</span>
                </p>

                <p>
                  Altitude:
                  <span className="font-semibold"> {trek.altitude}</span>
                </p>

                <p>
                  Location:
                  <span className="font-semibold"> {trek.location}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gray-500">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12 md:gap-16">

          {/* Left Side */}
          <div className="lg:col-span-2">

            {/* About */}
            <div>
              <h2 className="text-3xl md:text-5xl font-bold">
                About The Trek
              </h2>

              <p className="mt-6 text-white leading-7 md:leading-8 text-base md:text-lg">
                {trek.description}
              </p>
            </div>

            {/* Itinerary */}
            <div className="mt-16 md:mt-20">
              <h2 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12">
                Day Wise Itinerary
              </h2>

              <div className="space-y-6 md:space-y-8">

                <div className="border rounded-3xl p-6 md:p-8">
                  <h3 className="text-xl md:text-3xl font-bold">Day 1</h3>
                  <p className="mt-3 text-white">
                  DEHRADUN TO OSLA.
                  </p>
                </div>

                <div className="border rounded-3xl p-6 md:p-8">
                  <h3 className="text-xl md:text-3xl font-bold">Day 2</h3>
                  <p className="mt-3 text-white">
                    OSLA TO HAR KI DHUN.
                  </p>
                </div>

                <div className="border rounded-3xl p-6 md:p-8">
                  <h3 className="text-xl md:text-3xl font-bold">Day 2</h3>
                  <p className="mt-3 text-white">
                    HAR KI DHUN TO OSLA.
                  </p>
                </div>

                <div className="border rounded-3xl p-6 md:p-8">
                  <h3 className="text-xl md:text-3xl font-bold">Day 2</h3>
                  <p className="mt-3 text-white">
                    OLSA TO DEHRADUN.
                  </p>
                </div>

                

              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div>
            <div className="sticky top-32 bg-gray-300 rounded-3xl shadow-2xl p-6 md:p-8 border">

              <h2 className="text-3xl md:text-5xl font-bold text-green-600">
                ₹ {trek.price}
              </h2>

              <p className="mt-2 text-gray-500">Per Person</p>

              {/* 🔥 Book Now Working */}
              <Link
                to={`/book/${id}`}
                className="block text-center w-full bg-green-600 hover:bg-green-700 text-white py-4 md:py-5 rounded-2xl mt-8 md:mt-10 text-lg"
              >
                Book Now
              </Link>

              <div className="mt-8 md:mt-10 space-y-4 text-gray-600">

                <div className="flex justify-between">
                  <span>Duration</span>
                  <span className="font-semibold">{trek.duration}</span>
                </div>

                <div className="flex justify-between">
                  <span>Altitude</span>
                  <span className="font-semibold">{trek.altitude}</span>
                </div>

                <div className="flex justify-between">
                  <span>Location</span>
                  <span className="font-semibold">{trek.location}</span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default TrekDetails;