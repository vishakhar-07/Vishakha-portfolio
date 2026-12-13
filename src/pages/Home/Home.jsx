import React, { useState } from "react";
import TypeWriter from "typewriter-effect";
import { Link } from "react-scroll";
import { FiDownload, FiArrowRight, FiX } from "react-icons/fi";
import Resume from "../../assets/docs/resume.pdf";
import "./home.css";

const Home = () => {
  const [showPrompt, setShowPrompt] = useState(true);

  return (
    <section className="hero-section" id="home">
      <div className="hero-grid-overlay" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-inner">
        <h1 className="hero-heading hero-anim-1">
          Hi, I&apos;m Vishakha Rathod —{" "}
          <span className="hero-typewriter">
            <TypeWriter
              options={{
                strings: [
                  "MERN Stack Developer",
                  "Full Stack Developer",
                  "React.Js Developer",
                ],
                autoStart: true,
                loop: true,
                delay: 55,
                deleteSpeed: 35,
              }}
            />
          </span>
        </h1>

        <p className="hero-subtext hero-anim-3">
          Building fast, responsive, and scalable web applications with MongoDB,
          Express.js, React, and Node.js.
        </p>

        <div className="hero-actions hero-anim-4">
          <a
            className="hero-btn-primary"
            href="https://api.whatsapp.com/send?phone=918103191711"
            rel="noreferrer"
            target="_blank"
          >
            Hire Me <FiArrowRight size={16} />
          </a>

          <a
            className="hero-btn-secondary"
            href={Resume}
            download="Vishakha_Rathod_Resume.pdf"
          >
            <FiDownload size={15} /> My Resume
          </a>
        </div>

        {showPrompt && (
          <div className="hero-floating-pill hero-anim-4">
            <span>Looking to build something?</span>
            <Link
              to="contact"
              smooth={true}
              offset={-72}
              duration={350}
              className="hero-pill-link"
            >
              Contact me
            </Link>
            <button
              type="button"
              className="hero-pill-close"
              onClick={() => setShowPrompt(false)}
              aria-label="Dismiss contact prompt"
            >
              <FiX size={14} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Home;
