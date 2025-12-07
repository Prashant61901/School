import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="school-footer text-white">
      <div className="container">
        <div className="row gy-5 align-items-start">

          {/* LOGO + ABOUT */}
          <div className="col-lg-5 col-md-12">
            <img src="/images/logo.jpeg" className="footer-logo" alt="logo" />

            <p className="footer-about">
              Nutan English Medium School is dedicated to quality education,
              modern learning facilities, and nurturing every child's potential.
            </p>
          </div>

          {/* RIGHT SIDE: Quick Links + Facilities + Contact */}
          <div className="col-lg-7 col-md-12">
            <div className="row justify-content-between">

              {/* QUICK LINKS */}
              <div className="col-3 footer-col-small">
                <h5 className="footer-title">Quick Links</h5>
                <ul className="footer-links">
                  <li><Link to="/">Home</Link></li>
                  <li><Link to="/about">About Us</Link></li>
                  <li><Link to="/admission">Admissions</Link></li>
                  <li><Link to="/contact">Contact</Link></li>
                </ul>
              </div>

              {/* FACILITIES */}
              <div className="col-4 footer-col-small">
                <h5 className="footer-title">Facilities</h5>
                <ul className="footer-links">
                  <li><Link to="/facility/sports">Sports</Link></li>
                  <li><Link to="/facility/arts-crafts">Arts & Crafts</Link></li>
                  <li><Link to="/facility/computer-lab">Computer Lab</Link></li>
                  <li><Link to="/facility/science-lab">Science Lab</Link></li>
                </ul>
              </div>

              {/* CONTACT */}
              <div className="col-5 footer-col-small">
                <h5 className="footer-title">Contact</h5>

                <p className="contact-item">
                  <i className="bi bi-telephone me-2"></i> +91 98765 43210
                </p>

                <p className="contact-item">
                  <i className="bi bi-envelope me-2"></i> nutanschool@gmail.com
                </p>

                <p className="contact-item">
                  <i className="bi bi-geo-alt me-2"></i> Dhayari, Pune, Maharashtra
                </p>

                {/* SOCIAL ICONS */}
                <div className="footer-social mt-3">
                  <a href="#"><i className="bi bi-facebook"></i></a>
                  <a href="#"><i className="bi bi-instagram"></i></a>
                  <a href="#"><i className="bi bi-youtube"></i></a>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="footer-bottom text-center mt-4 pt-3">
          Copyright © {year} Nutan English Medium School —
          All Rights Reserved | Designed by JBJM AI Cloud Pvt Ltd.
        </div>
      </div>
    </footer>
  );
}
