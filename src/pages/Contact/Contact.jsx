import React, { useState } from "react";
import "./Contact.css";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaWhatsapp } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ type: "error", text: "Please fill in all fields." });
      return;
    }

    setLoading(true);
    setStatus({ type: "", text: "" });

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    const templateParams = {
      from_name: cleanName,
      name: cleanName,
      from_email: cleanEmail,
      email: cleanEmail,
      reply_to: cleanEmail,
      message: `${cleanMessage}\n\n---\nSender Name: ${cleanName}\nSender Email: ${cleanEmail}`,
    };

    emailjs
      .send(
        "service_3sv6vcp",
        "template_f6o8jq8",
        templateParams,
        "1ZwXFVTUnxETg8pDi"
      )
      .then(
        () => {
          setStatus({ type: "success", text: "Message sent successfully!" });
          setName("");
          setEmail("");
          setMessage("");
          setLoading(false);
        },
        () => {
          setStatus({
            type: "error",
            text: "Failed to send message. Please try again.",
          });
          setLoading(false);
        }
      );
  };

  return (
    <section className="contact-section reveal" id="contact">
      <div className="section-header">
        <span className="section-eyebrow">Get In Touch</span>
        <h2 className="section-title">Contact Me</h2>
        <hr className="section-divider" />
      </div>

      <div className="contact-card">
        <div className="row g-0">
          <div className="col-lg-5 contact-info-panel">
            <span className="contact-panel-tag">Let&apos;s Connect</span>
            <h3>Open for full-stack opportunities &amp; projects</h3>
            <p>
              Feel free to reach out for MERN stack roles, freelance web apps, or
              collaboration.
            </p>

            <div className="contact-meta">
              <FiMapPin size={16} />
              <span>Indore , Madhya Pradesh</span>
            </div>

            <div className="contact-meta">
              <FiMail size={16} />
              <a
                href="mailto:rvishakha901@gmail.com"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                rvishakha901@gmail.com
              </a>
            </div>

            <div className="contact-meta">
              <FiPhone size={16} />
              <a
                href="tel:+918103191711"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                +918103191711
              </a>
            </div>

            <div className="contact-social-links">
              <a
                href="https://www.linkedin.com/in/vishakha-rathod-developer?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <BsLinkedin size={18} /> LinkedIn
              </a>
              <a
                href="https://github.com/vishakhar-07"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <BsGithub size={18} /> GitHub
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=918103191711"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={18} /> WhatsApp
              </a>
            </div>
          </div>

          <div className="col-lg-7">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="mb-3">
                <label className="contact-label" htmlFor="contact-name">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="contact-label" htmlFor="contact-email">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="contact-label" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="msg"
                  rows={4}
                  placeholder="Write your message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {status.text && (
                <div className={`contact-status ${status.type}`}>
                  {status.text}
                </div>
              )}

              <button className="contact-submit-btn" type="submit" disabled={loading}>
                <FiSend size={15} />
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
