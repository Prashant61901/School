import React from "react";
import "./CampusLife.css";

export default function CampusLife() {
  const items = [
    {
      title: "Student Life",
      text: "Our school provides opportunities for students to explore academic and extracurricular pursuits, fostering excellence.",
      image: "/images/StudentLife.webp",
    },
    {
      title: "Arts & Culture",
      text: "Our vibrant arts community encourages creativity through music, drama, and visual arts programs.",
      image: "/images/Arts.webp",
    },
    {
      title: "Athletics",
      text: "We believe in the power of sports to teach teamwork, leadership, and perseverance.",
      image: "/images/Athletics.webp",
    },
  ];

  return (
    <section className="campus-section">

      {/* LEFT */}
      <div className="campus-left fade-up">
        <h2 className="campus-title">CAMPUS LIFE</h2>
        <p className="campus-text">
          At Nutan English Medium School, we believe in fostering a nurturing environment 
          where students can grow academically and personally. Our curriculum and 
          faculty ensure every student reaches their full potential.
        </p>

        <img src="/images/vector.webp" className="campus-curve" alt="decor" />
      </div>

      {/* RIGHT CARDS */}
      <div className="campus-right fade-up">
        {items.map((item, i) => (
          <div className="campus-card" key={i}>
            
            {/* Hidden background image */}
            <div
              className="card-bg"
              style={{ backgroundImage: `url(${item.image})` }}
            ></div>

            {/* Text Content */}
            <div className="card-content">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="arrow-btn">➜</div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
