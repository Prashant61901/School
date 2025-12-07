import React, { useEffect, useState } from "react";
import "./StatsSection.css";

export default function StatsSection() {
  const stats = [
    { number: 1500, label: "Enrolled Students from Pre-Primary to Grade 10" },
    { number: 60, label: "High Qualified Faculty & Staff" },
    { number: 10, label: "Years of Academic Excellence" },
    { number: 5000, label: "Books & Resources in the Library" },
  ];

  const [counted, setCounted] = useState(false);
  const [values, setValues] = useState(stats.map(() => 0));

  // Number animation on scroll
  useEffect(() => {
    function handleScroll() {
      const section = document.querySelector(".stats-section");
      if (!section) return;

      const sectionTop = section.getBoundingClientRect().top;
      if (sectionTop < window.innerHeight - 100 && !counted) {
        setCounted(true);

        stats.forEach((stat, i) => {
          let start = 0;
          const end = stat.number;
          const duration = 1000; // 1s
          const stepTime = Math.max(20, duration / end);

          const counter = setInterval(() => {
            start += 1;
            setValues((prev) => {
              const updated = [...prev];
              updated[i] = start;
              return updated;
            });

            if (start >= end) clearInterval(counter);
          }, stepTime);
        });
      }
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [counted, stats]);

  return (
    <section className="stats-section">
      <div className="stats-container">

        {stats.map((stat, index) => (
          <div className="stat-box fade-up" key={index}>
            <h2 className="stat-number">{values[index]}+</h2>
            <p className="stat-label">{stat.label}</p>

            {index !== stats.length - 1 && <div className="vertical-divider"></div>}
          </div>
        ))}

      </div>
    </section>
  );
}
