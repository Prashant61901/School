import React from "react";
import "./ContactPage.css";
import MapSection from "./MapSection";

export default function ContactPage() {
  return (
    <div className="contact-page">

      {/* ================== PARALLAX HEADER ================== */}
      <div className="contact-header">
        <h1>Contact Us</h1>

        <div className="breadcrumb">
          <a href="/">Home</a> <span>›</span> <p>Contact Us</p>
        </div>
      </div>

      {/* ================== CONTACT INFORMATION ================== */}
      <section className="contact-info container">

<h2 className="section-title">Contact Information</h2>

<div className="info-row">

  <div className="info-card">
    <i className="bi bi-geo-alt-fill info-icon"></i>
    <p className="info-text">
    CRM5+39G, Jadhav Nagar, Mahadev Nagar, <br />
    Dhayari, Khadewadi, Pune,<br />
      Maharashtra 411041
    </p>
  </div>

  <div className="info-card">
    <i className="bi bi-telephone-fill info-icon"></i>
    <p className="info-text">
      +91 91468 33833 <br />
      +91 84219 39535
    </p>
  </div>

  <div className="info-card">
    <i className="bi bi-envelope-fill info-icon"></i>
    <p className="info-text">
      Our friendly team is here to help <br />
      nutanschool@gmail.com
    </p>
  </div>

</div>
</section>


      {/* ================== GOOGLE MAP ================== */}
      <MapSection></MapSection>


    </div>
  );
}
