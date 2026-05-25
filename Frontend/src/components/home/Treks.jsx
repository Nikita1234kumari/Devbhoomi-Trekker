import TrekCard from "./TrekCard";

import trek1 from "../../assets/images/HarKiDhun.png";
import trek2 from "../../assets/images/KedarKantha.png";

const Treks = () => {
  const trekData = [
    {
      image: trek1,
      title: "Har Ki Dun",
      days: "5 Days",
      price: "5999",
      buttonText: "View Details"
    },
    {
      image: trek2,
      title: "Kedarkantha",
      days: "5 Days",
      price: "6999",
      buttonText: "Coming Soon"
    }
  ];

  return (
    <section className="bg-slate-200 py-24 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center">

          <p className="text-green-500 font-semibold tracking-[0.3em] uppercase">
            Popular Tre
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Find Your Next Adventure
          </h2>

          <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover breathtaking mountain destinations, thrilling trails,
            snowy peaks, and unforgettable trekking experiences curated
            for adventure lovers.
          </p>

        </div>

        {/* Trek Cards */}
        <div className="mt-20 flex flex-wrap justify-center gap-10">

          {trekData.map((trek, index) => (
            <TrekCard
              key={index}
              {...trek}
            />
          ))}

        </div>

      </div>

    </section>
  );
};

export default Treks;