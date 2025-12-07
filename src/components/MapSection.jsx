import React from "react";
import "./MapSection.css";

export default function MapSection() {
  return (
    <section className="contact-map-section fade-up">
    

      <div className="map-wrapper">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23065.60235622695!2d73.77225291083981!3d18.432656000000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2955a166c8b39%3A0x6d2cb455c0c00030!2sNutan%20English%20Medium%20School!5e1!3m2!1sen!2sin!4v1764319781826!5m2!1sen!2sin"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Nutan English Medium School Location"
        ></iframe>
      </div>
    </section>
  );
}
