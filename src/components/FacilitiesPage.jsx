import React from "react";
import "./Facilities.css";
import { Link } from "react-router-dom";

export default function FacilitiesPage() {
  const facilities = [
    { title: "Libraries", image: "/images/lab.jpg", slug: "library" },
    { title: "Science Labs", image: "/images/lab1.jpg", slug: "science-lab" },
    { title: "Smart Classrooms", image: "/images/classroom.jpg", slug: "smart-classrooms" },
    { title: "Computer Labs", image: "/images/com.jpg", slug: "computer-lab" },
    { title: "Sports Arenas", image: "/images/sport.jpeg", slug: "sports" },
    { title: "Arts & Crafts Studios", image: "/images/Arts.jpg", slug: "arts-crafts" },
    { title: "Music Rooms", image: "/images/music.jpg", slug: "music-room" },
  ];

  return (
    <div className="facilities-page">

      {/* PARALLAX HEADER */}
      <header className="facilities-header">
        <h1>Our Facilities</h1>
        <p>Modern infrastructure for a better learning experience</p>
      </header>

      {/* CARDS GRID */}
      <div className="facilities-grid container">
        {facilities.map((item, index) => (
          <div key={index} className="facility-card fade-up">
            
            <img src={item.image} alt={item.title} />

            <div className="facility-card-bottom">
              <Link to={`/facility/${item.slug}`} className="facility-title">
                {item.title}
              </Link>

              <Link to={`/facility/${item.slug}`} className="facility-arrow">→</Link>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
