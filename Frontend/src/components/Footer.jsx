// src/components/layout/Footer.jsx

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#071018] text-white pt-20 pb-8">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-5 gap-12">

        {/* Brand */}
        <div className="lg:col-span-2">
          <h2 className="text-4xl font-bold">
            Devbhoomi <span className="text-green-500">Trekkers</span>
          </h2>

          <p className="mt-6 text-gray-400 leading-8 max-w-md">
            Explore beyond limits. Discover breathtaking Himalayan treks,
            peaceful campsites and unforgettable adventures across Uttarakhand.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-2xl font-semibold mb-6">Quick Links</h3>

          <ul className="space-y-4 text-gray-400">

            <li>
              <Link to="/" className="hover:text-green-400 duration-300">
                Home
              </Link>
            </li>

            <li>
              <Link to="/treks" className="hover:text-green-400 duration-300">
                Treks
              </Link>
            </li>

            <li>
              <Link to="/destinations" className="hover:text-green-400 duration-300">
                Destinations
              </Link>
            </li>

            <li>
              <Link to="/about" className="hover:text-green-400 duration-300">
                About
              </Link>
            </li>

            <li>
              <Link to="/contact" className="hover:text-green-400 duration-300">
                Contact
              </Link>
            </li>

          </ul>
        </div>

        {/* Popular Treks */}
        <div>
          <h3 className="text-2xl font-semibold mb-6">Popular Treks</h3>

          <ul className="space-y-4 text-gray-400">

            <li>
              <Link to="/trek/kedarkantha" className="hover:text-green-400 duration-300">
                Kedarkantha Trek
              </Link>
            </li>

            <li>
              <Link to="/trek/harkidun" className="hover:text-green-400 duration-300">
                Har Ki Dun Trek
              </Link>
            </li>

            <li>
              <Link to="/trek/brahmatal" className="hover:text-green-400 duration-300">
                Brahmatal Trek
              </Link>
            </li>

            <li>
              <Link to="/trek/valley-of-flowers" className="hover:text-green-400 duration-300">
                Valley Of Flowers
              </Link>
            </li>

          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-2xl font-semibold mb-6">Contact Us</h3>

          <div className="space-y-5 text-gray-400">

            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-green-500" />
              <span>+91 639814162</span>
            </div>

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-green-500" />
              <span>devbhoomitrekkers@gmail.com</span>
            </div>

            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-green-500 mt-1" />
              <span>Dehradun, Uttarakhand, India</span>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500">
        © 2026 Devbhoomi Trekkers. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;