import React from "react";
import { useParams } from "react-router-dom";
import "./FacilityDetail.css";

export default function FacilityDetail() {
  const { slug } = useParams();

  const data = {
    "library": {
      title: "School Library",
      img: "/images/lab.jpg",
      desc: [
        "Our school library provides an enriching learning environment filled with books, digital resources, and reference materials.",
        "Students can read, research, and explore knowledge comfortably in a peaceful setting that encourages self-study and reading habits.",
        "The library is equipped with subject-wise books, storybooks, competitive exam guides, and digital learning support.",
        "It helps students develop imagination, vocabulary, and critical thinking."
      ]
    },
  
    "science-lab": {
      title: "Science Laboratories",
      img: "/images/lab1.jpg",
      desc: [
        "Our advanced Physics, Chemistry, and Biology laboratories provide students with hands-on learning experiences.",
        "Each lab is equipped with modern tools, models, and safety equipment that help students understand scientific concepts through real experiments.",
        "Students actively participate in observations, experiments, and scientific analysis, which strengthens their problem-solving skills.",
        "Practical learning develops curiosity, confidence, and scientific thinking."
      ]
    },
  
    "smart-classrooms": {
      title: "Smart Classrooms",
      img: "/images/classroom.jpg",
      desc: [
        "Smart classrooms enhance learning through digital boards, projectors, and audio-visual content.",
        "Teachers use animations, videos, and presentations to make lessons interesting and easier to understand.",
        "This modern approach improves attention, retention, and understanding of concepts."
      ]
    },
  
    "computer-lab": {
      title: "Computer Lab",
      img: "/images/com.jpg",
      desc: [
        "Our computer lab is equipped with high-speed computers and modern educational software.",
        "Students learn essential digital skills including typing, coding, presentations, and graphical creativity.",
        "Hands-on computer training prepares students for the digital future and enhances logical thinking."
      ]
    },
  
    "sports": {
      title: "Sports Arenas",
      img: "/images/sport.jpeg",
      desc: [
        "Sports and physical activities are an essential part of our school curriculum.",
        "We offer indoor and outdoor sports facilities including cricket, football, kabaddi, badminton, and running tracks.",
        "Sports help students build confidence, discipline, teamwork, and leadership qualities."
      ]
    },
  
    "arts-crafts": {
      title: "Arts & Crafts Studio",
      img: "/images/Arts.jpg",
      desc: [
        "Our arts & crafts studio encourages students to explore drawing, painting, clay work, and handicrafts.",
        "The creative space helps children express themselves freely and build focus and imagination.",
        "Art activities help develop confidence, creativity, and innovative thinking."
      ]
    },
  
    "music-room": {
      title: "Music Rooms",
      img: "/images/music.jpg",
      desc: [
        "Our music room is equipped with tabla, harmonium, guitar, keyboard, and drums.",
        "Students receive training in classical, vocal, and instrumental music.",
        "Music improves discipline, rhythm, memory power, and emotional expression."
      ]
    }
  };
  

  const facility = data[slug];

  if (!facility) return <h2 style={{ padding: "60px" }}>Facility Not Found</h2>;

  return (
    <div className="facility-detail-page">

      {/* BEAUTIFUL PARALLAX HEADER */}
      <header
        className="facility-header"
        style={{ backgroundImage: `url(${facility.img})` }}
      >
        <div className="header-overlay"></div>
        <h1>{facility.title}</h1>
      </header>

      {/* MODERN TWO-COLUMN LAYOUT */}
      <section className="facility-content container fade-up">

        <div className="facility-image">
          <img src={facility.img} alt={facility.title} />
        </div>
        <div className="facility-text">
  {facility.desc.map((para, index) => (
    <p key={index}>{para}</p>
  ))}
</div>


      </section>

    </div>
  );
}
