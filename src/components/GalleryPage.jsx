import React, { useState } from "react";
import "./GalleryPage.css";

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState("images");

  // Replace these with your real images & videos
  const images = [
    "/images/about.webp",
    "/images/2025-02-11.webp",
    "/images/206.webp",
    "/images/204.webp",
    "/images/203.webp",
    "/images/202.webp",
    "/images/20257.webp",
    "/images/20258.webp",
    "/images/20259.webp",
    "/images/Arts.webp",
    "/images/Athletics.webp",
    "/images/StudentLife.webp",
    "/images/unnamed.webp",
    "/images/unnamed1.webp",
    "/images/unnamed3.webp",
    "/images/unnamed5.webp",
    "/images/unnamed7.webp",
    "/images/unnamed9.webp",
    "/images/unnamed23.webp",
    "/images/unnamed56.webp",




  ];

  const videos = [
    "https://www.youtube.com/embed/fpmjlqQzUhg",
    "https://www.youtube.com/embed/fpmjlqQzUhg?si=dxATnNQDu2DqkHY8",
    "https://www.youtube.com/embed/DXKKzHHHKB8?si=_EVd-Dr1YG1_eydO",
    "https://www.youtube.com/embed/gi6Ba6sJ40o?si=O-DVD-54RbB7IkBi",
    "https://www.youtube.com/embed/HwF2Fpgk2lY?si=FNU8GFbhuvVpT2mb",
    "https://www.youtube.com/embed/B8iM-wd58Oo?si=ZHzGVvyE5PnPWqdz",
  ];

  return (
    <div className="gallery-page">

      {/* PARALLAX HEADER */}
      <div className="gallery-header">
        <h1>School Gallery</h1>
        <p>Explore our campus moments, activities, and achievements.</p>
      </div>

      <div className="container">

        {/* TABS */}
        <div className="gallery-tabs">
          <button
            className={activeTab === "images" ? "active" : ""}
            onClick={() => setActiveTab("images")}
          >
            Images
          </button>

          <button
            className={activeTab === "videos" ? "active" : ""}
            onClick={() => setActiveTab("videos")}
          >
            Videos
          </button>
        </div>

        {/* IMAGE GRID */}
        {activeTab === "images" && (
          <div className="image-grid fade-up">
            {images.map((img, index) => (
              <div key={index} className="image-card">
                <img loading="lazy" src={img} alt="school" />
              </div>
            ))}
          </div>
        )}

        {/* VIDEO GRID */}
        {activeTab === "videos" && (
          <div className="video-grid fade-up mb-4">
            {videos.map((url, index) => (
              <div key={index} className="video-card">
                <iframe
                  src={`${url}?rel=0&controls=1`}
                  loading="lazy"
                  allowFullScreen
                  title={`video-${index}`}
                ></iframe>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
