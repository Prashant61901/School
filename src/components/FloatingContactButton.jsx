import React, { useState } from "react";
import "./FloatingContactButton.css";

export default function FloatingContactButton() {
  const [open, setOpen] = useState(false);

  const whatsappNumber = "918275116547"; // <-- your WhatsApp number
  const emailId = "nutanschool@gmail.com";

  return (
    <div className="floating-wrapper">

      {/* EXPANDED ICONS */}
      {open && (
        <div className="floating-icons">

          {/* WhatsApp */}
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="icon whatsapp"
          >
            <i className="bi bi-whatsapp"></i>
          </a>

          {/* Email */}
          <a
            href={`mailto:${emailId}`}
            className="icon email"
          >
            <i className="bi bi-envelope-fill"></i>
          </a>

          {/* Close Button */}
          <button className="icon close" onClick={() => setOpen(false)}>
            <i className="bi bi-x-lg"></i>
          </button>

        </div>
      )}

      {/* MAIN FLOATING BUTTON */}
      <button className="floating-btn" onClick={() => setOpen(!open)}>
        <i className="bi bi-chat-left-text"></i>
      </button>

    </div>
  );
}
