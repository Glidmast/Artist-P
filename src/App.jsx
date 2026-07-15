import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Artists from "./pages/Artists";
import Studios from "./pages/Studios";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Partners from "./pages/Partners";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";

import SmartChalkSection from "./components/SmartChalkSection";

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#050505",
      }}
    >
      <Header />

      <Routes>
        {/* Homepage */}
        <Route path="/" element={<Home />} />

        {/* Core Pages */}
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/artists" element={<Artists />} />
        <Route path="/studio-s" element={<Studios />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />

        {/* Smart Chalk (Dedicated Page) */}
        <Route path="/smart-chalk" element={<SmartChalkSection />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </div>
  );
}