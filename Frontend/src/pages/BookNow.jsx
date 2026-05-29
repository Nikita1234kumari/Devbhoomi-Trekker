import { useParams } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const BookNow = () => {
  const { id } = useParams();

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-500 pt-32 pb-16 px-4 flex items-center">
        <div className="max-w-3xl mx-auto bg-gray-300 p-8 rounded-2xl shadow-lg">
          <h2 className="text-3xl font-bold text-center mb-6">
            Book Your Trek
          </h2>

          <p className="text-center text-gray-500 mb-6">Trek ID: {id}</p>

          <form className="space-y-5 ">
            {/* Name */}
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded-lg"
              required
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-3 rounded-lg"
              required
            />

            {/* Phone */}
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border p-3 rounded-lg"
              required
            />

            {/* Date */}
            <input
              type="date"
              className="w-full border p-3 rounded-lg"
              required
            />

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
            >
              Confirm Booking
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default BookNow;