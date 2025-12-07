import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./components/About";
import ContactPage from "./components/ContactPage";
import GalleryPage from "./components/GalleryPage";
import FacilitiesPage from "./components/FacilitiesPage";
import FacilityDetail from "./components/FacilityDetail";
import ScrollToTop from "./components/ScrollToTop";
import FloatingContactButton from "./components/FloatingContactButton";

function App() {
  return (
    <Router>
       <ScrollToTop/>
      <Header />

      <Routes>
       
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/facility/:slug" element={<FacilityDetail />} />
        
      </Routes>
      <FloatingContactButton />

      <Footer />
    </Router>
  );
}

export default App;
