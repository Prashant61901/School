import React from "react";
import { Link } from "react-router-dom";
import "./AboutSection.css";

export default function AboutSection() {
  return (
    <section className="about-section">
      <div className="about-container">

        {/* LEFT SIDE */}
        <div className="about-left">
          <h2 className="about-title">
            ABOUT OUR <br /> SCHOOL
          </h2>

          <div className="about-content-box">
            <div className="vertical-line"></div>

            <p className="about-text">
  Nutan English Medium School, Dhayari – SSC Board (1st to 10th) is one of Pune’s
  top-rated institutions, offering quality education, modern facilities, and
  holistic development for every child. We are committed to shaping confident,
  creative, and responsible learners by providing a balanced blend of academics,
  extracurricular activities, and life skills.
  <br /><br />
  
</p>

          </div>

          <button className="about-btn">
  <Link to="/about" className="about-link">
    Read More <span className="arrow">→</span>
  </Link>
</button>

        </div>

        {/* RIGHT SIDE */}
        <div className="about-right">
          <img src="/images/about.webp" alt="School" />
        </div>
      </div>
    </section>
  );
}
