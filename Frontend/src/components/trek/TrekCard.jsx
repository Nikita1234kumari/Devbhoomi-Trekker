import { Link } from "react-router-dom";

function TrekCard({ trek }) {
  return (
    <div className="w-80 bg-gray-300 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl duration-300 group">

      {/* Image */}
      <div className="relative overflow-hidden">

        <img
          src={trek.image}
          alt={trek.title}
          className="h-80 w-full object-cover group-hover:scale-110 duration-500"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Price */}
        <div className="absolute top-5 right-5 bg-green-800 text-white px-5 py-2 rounded-full text-sm font-semibold shadow-lg">
          ₹ {trek.price}/-
        </div>
      </div>

      {/* Content */}
      <div className="p-8">

        {/* Duration */}
        <div className="inline-block bg-green-400 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
          {trek.duration}
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold mt-5">
          {trek.title}
        </h2>

        {/* Description */}
        <p className="mt-4 text-gray-800 leading-7 text-sm">
          {trek.description}
        </p>

        {/* Bottom */}
        <div className="flex items-center justify-between mt-8">

          <div>
            <p className="text-gray-700 text-sm">
              Starting From
            </p>

            <h3 className="text-2xl font-bold text-green-600 mt-1">
              ₹ {trek.price}/-
            </h3>
          </div>

          <Link
            to={`/trek/${trek.id}`}
            className={`px-5 py-3 rounded-xl duration-300 ${trek.buttonText === "Coming Soon"
              ? "bg-gray-500 cursor-not-allowed pointer-events-none text-white"
              : "bg-black hover:bg-green-600 text-white"
              }`}
          >
            {trek.buttonText}
          </Link>
        </div>

      </div>
    </div>
  );
}

export default TrekCard;