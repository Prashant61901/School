import React, { useState } from "react";
import { Link } from "react-router-dom";   // <<< IMPORTANT
import "bootstrap/dist/css/bootstrap.min.css";
import "./Header.css";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="main-header shadow-sm">
      <div className="container d-flex align-items-center justify-content-between">

        {/* LOGO */}
        <Link to="/" className="logo">
          <img src="/images/logo.jpeg" alt="School Logo" />
        </Link>

        {/* NAVIGATION */}
        <nav className={`nav ${open ? "open" : ""}`}>
          <ul>
            <li>
              <Link to="/" onClick={() => setOpen(false)}>Home</Link>
            </li>

            <li>
              <Link to="/about" onClick={() => setOpen(false)}>About Us</Link>
            </li>

           

            <li>
              <Link to="/facilities" onClick={() => setOpen(false)}>Facilities</Link>
            </li>

            <li>
              <Link to="/gallery" onClick={() => setOpen(false)}>Gallery</Link>
            </li>

            <li>
              <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
            </li>
          </ul>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <div className={`hamburger ${open ? "active" : ""}`} onClick={() => setOpen(!open)}>
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </header>
  );
}
