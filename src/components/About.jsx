import React from "react";
import "./About.css";
import StatsSection from "./StatsSection";

export default function About() {
  return (
    <div className="about-page">

      {/* ================= PARALLAX HEADER ================= */}
      <div className="about-header">
        <h1>About Us</h1>

        <div className="breadcrumb">
          <a href="/">Home</a> <span>›</span> <p>About Us</p>
        </div>
      </div>

      {/* ================= SECTION 1 ================= */}
      <section className="about-section container reverse fade-up mt-4">
        <div className="about-left">
          <h2>About Nutan English Medium School</h2>
          <p>
  Nutan English Medium School, Dhayari — SSC Board (1st to 10th) — embraces a diverse
  and vibrant student community. We offer a strong blend of academic excellence,
  cultural activities, and modern technological learning to create a dynamic and
  engaging school environment. With smart classrooms, digital learning tools,
  sports facilities, and co-curricular programs, we ensure every child develops
  confidence, creativity, and essential life skills.
</p>

<p>
  We are committed to shaping young minds into responsible, forward-thinking
  individuals prepared for future challenges. Nutan English Medium School takes
  pride in delivering a holistic learning experience that focuses not only on
  examination success but also on character-building, personality development,
  and real-life readiness. Our goal is to empower students with the knowledge,
  values, and skills needed for a bright and successful future.
</p>

        </div>

        <div className="about-right">
          <img src="/images/about.webp" alt="School Campus" />
        </div>
      </section>
      <StatsSection/>

      {/* ================= SECTION 2 (VIDEO) ================= */}
      <section className="about-section container fade-up mt-4">
        <div className="about-left">
          <h2>Director's Message</h2>
          <p>
          I am delighted to welcome you to Nutan English Medium School.
          </p>
          <p>
          We are committed to providing a progressive learning environment that harmoniously blends academics, sports, cultural activities, and essential life skills. With a dedicated team of teachers, modern facilities, and innovative teaching practices, we strive to nurture creativity, critical thinking, and social responsibility in every student.
          </p>
          <p>At Nutan English Medium School, we believe that education is a shared journey. We greatly value the support of parents, teachers, and the community in shaping young minds. Together, we work to develop confident, responsible, and visionary individuals who will make meaningful contributions to society.</p>
          <strong>Mr.Director Name</strong>
        </div>

        <div className="about-right">
          <img src="/images/IMG_20250320_114905.jpg" alt="Director Image" />
        </div>
      </section>

      {/* ================= SECTION 3 ================= */}
    
      <section className="about-video-section fade-up">
        <h2>Our Campus Tour</h2>

        <div className="youtube-wrapper">
    <iframe
      src="https://www.youtube.com/embed/fpmjlqQzUhg?autoplay=1&mute=1&loop=1&playlist=fpmjlqQzUhg&controls=1&modestbranding=1&rel=0&showinfo=0"
      title="Campus Tour Video"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    ></iframe>
  </div>

        <p className="video-desc">
        Nutan English Medium School offers an immersive glimpse into our vibrant campus life. Explore the lively atmosphere of our classrooms, our cutting-edge facilities, and the diverse areas dedicated to co-curricular activities. Experience firsthand the warm and dynamic environment that inspires creativity, critical thinking, and holistic development in our students. Join us on this visual journey to see why Nutan English Medium School — from Jr. KG to 10th — is the ideal place for academic excellence and personal growth.
        </p>
      </section>


   
    </div>
  );
}
