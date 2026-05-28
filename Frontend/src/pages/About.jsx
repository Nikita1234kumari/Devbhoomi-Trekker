import Navbar from "../components/common/Navbar.jsx";
import Footer from "../components/common/Footer.jsx";
import { Link } from "react-router-dom";

import devbhoomiTrekkerBg from "../assets/images/DevbhoomiTrekkersBg.png"

function About() {
    return (
        <>
            <Navbar />

            <section className="pt-32 pb-24 px-6 bg-gray-600">

                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left */}
                    <div>

                        <h1 className="text-6xl font-bold text-white leading-tight">
                            About
                            <span className="text-green-600">
                                {" "}Devbhoomi Trekkers
                            </span>
                        </h1>

                        <p className="mt-8 text-white leading-8 text-lg">
                            Devbhoomi Trekkers is a trekking and
                            adventure organization based in Uttarakhand.
                            We organize safe and unforgettable Himalayan
                            experiences for trekkers across Uttrakhand.
                        </p>

                        <p className="mt-8 text-white leading-8 text-lg">
                            From snow-covered mountains to beautiful
                            valleys and peaceful campsites, our mission
                            is to connect people with nature.
                        </p>

                        <Link
                            to="/treks"
                            className="inline-block mt-10 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-2xl font-semibold transition duration-300 shadow-lg hover:shadow-xl"
                        >
                            Explore Treks
                        </Link>

                    </div>

                    {/* Right */}
                    <div>

                        <img
                            src={devbhoomiTrekkerBg}
                            alt="bg-image"
                            className="rounded-3xl shadow-2xl"
                        />
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}

export default About;