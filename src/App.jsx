import { Navigate, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Artists from "./pages/Artists";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Partners from "./pages/Partners";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#050505",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header />

      <div style={{ flex: '1 0 auto' }}>
        <Routes>
        {/* Homepage */}
        <Route path="/" element={<Home />} />

        {/* Core Pages */}
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/artist" element={<Artists />} />
        <Route path="/artists" element={<Navigate to="/artist" replace />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />

        <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}
