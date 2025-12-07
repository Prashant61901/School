import React from "react";
import "./VideoSection.css";

export default function VideoSection() {
  return (
    <section className="video-section">
      <div className="video-overlay"></div>

      <video
  className="bg-video"
  src="/videos/WhatsApp.mp4"
  autoPlay
  loop
  muted
  playsInline
/>

    </section>
  );
}
