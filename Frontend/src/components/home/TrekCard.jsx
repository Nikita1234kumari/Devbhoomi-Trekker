import { Link } from "react-router-dom";

const TrekCard = ({ image, title, days, price, buttonText, id }) => {
  return (
    <div className="w-full sm:max-w-sm mx-auto group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500 hover:-translate-y-2">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-56 sm:h-72 md:h-80 object-cover group-hover:scale-110 transition duration-700"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition duration-500"></div>

        {/* Price */}
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-green-500 text-white px-3 py-1 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold shadow-lg">
          ₹ {price}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">
            {title}
          </h3>

          <span className="text-xs sm:text-sm bg-green-100 text-green-700 px-2 py-1 sm:px-3 rounded-full font-medium whitespace-nowrap">
            {days}
          </span>
        </div>

        <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
          Experience breathtaking mountain views, peaceful valleys, thrilling
          trails, and unforgettable adventures.
        </p>

        {/* Button */}
       <Link to={`/trek/${id}`}
          className={`block w-full text-center mt-4 px-4 py-2 sm:px-5 sm:py-3 rounded-xl duration-300 ${
            buttonText === "Coming Soon"
              ? "bg-gray-400 cursor-not-allowed pointer-events-none text-white"
              : "bg-black hover:bg-green-600 text-white"
          }`}
        >
          {buttonText}
        </Link>
      </div>
    </div>
  );
};

export default TrekCard;
