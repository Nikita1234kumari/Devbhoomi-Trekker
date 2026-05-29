import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/Home";
import TreksPage from "./pages/Treks";
import ContactPage from "./pages/Contact";
import TrekDetailsPage from "./pages/TrekDetails";
import AbouttPage from "./pages/About";
import DestinationPage from "./pages/Destination";
import Gallery from "./pages/Gallery.jsx";
import TrekDetails from "./pages/TrekDetails";
import BookNow from "./pages/BookNow";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/treks" element={<TreksPage />} />
        <Route path="/trek/:id" element={<TrekDetails />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AbouttPage />} />
        <Route path="/trek-details" element={<TrekDetailsPage />} />
        <Route path="/destinations" element={<DestinationPage />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/book/:id" element={<BookNow />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;