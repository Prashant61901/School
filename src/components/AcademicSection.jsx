import React from "react";
import "./AcademicSection.css";

export default function AcademicSection() {
  const activities = [
    "Sports Programs",
    "Music and Drama Club",
    "Science Club",
    "Art Club",
    "Debate Team",
    "Coding and Robotics Club",
    "Environmental Club",
    "Chess Club",
    "Literature Club",
    "Community Service Club",
  ];

  return (
    <section className="academic-section">

      <div className="academic-container">

        {/* LEFT SIDE */}
        <div className="academic-left fade-up">
          <h2 className="academic-title">Academic Excellence</h2>
          <p className="academic-text">
            We strive to provide an enriching educational environment that nurtures both the 
            academic and personal growth of our students. Our programs are tailored to foster 
            a love of learning and develop skills for future success.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="academic-right fade-up">
          <div className="activity-card">
            <h3 className="card-title">Extracurricular Activities</h3>

            <ul className="activity-list">
              {activities.map((item, i) => (
                <li key={i}>
                  <span className="check">✔</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
