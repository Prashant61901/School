import React, { useEffect, useState } from "react";
import "./GoogleReviewSlider.css";

export default function GoogleReviewSlider() {

  // Simple Testimonial Data
  const reviews = [
    {
      name: "Nutan English Medium School, Dhayari",
      review: `SSC Board (1st to 10th) — embracing a diverse and vibrant student community.
We offer strong academics, cultural activities, and modern technological learning.
Smart classrooms, sports facilities, digital tools, and co-curricular activities
help every child develop confidence, creativity, and life skills.`
    },

    {
      name: "Parents' Feedback",
      review: `Excellent discipline, modern teaching methods, and personalized attention.
The school focuses on overall development and strong values.`
    },

    {
      name: "Student Experience",
      review: `Fun activities, sports events, cultural programs, and interactive learning.
The environment encourages confidence and creativity among students.`
    }
  ];

  const [index, setIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 3500);
    return () => clearInterval(timer);
  });

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="google-review-slider-section">

      {/* Title */}
      <div className="gr-title-box">
        <h2>Testimonials</h2>
        <p>Feedback from our students and parents.</p>
      </div>

      {/* Slider */}
      <div className="slider-wrapper">

        {/* Left Arrow */}
        <button className="arrow1 left" onClick={prevSlide}>❮</button>

        {/* Review Box */}
        <div className="review-slide fade-review">
          <h3 className="review-name">{reviews[index].name}</h3>
          <p className="review-text">{reviews[index].review}</p>
        </div>

        {/* Right Arrow */}
        <button className="arrow1 right" onClick={nextSlide}>❯</button>
      </div>

      {/* Dots */}
      <div className="dots">
        {reviews.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
          ></span>
        ))}
      </div>

    </section>
  );
}
