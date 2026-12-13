import React, { useEffect, useState } from "react";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaWhatsapp } from "react-icons/fa";
import { Link } from "react-scroll";
import { useTheme } from "../../context/ThemeContext";
import "./SideRails.css";

const SideRails = () => {
  const [theme] = useTheme();
  const [overHero, setOverHero] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkPosition = () => {
      const hero = document.getElementById("home");
      if (hero) {
        const rect = hero.getBoundingClientRect();
        // Midpoint of the viewport height (~50vh) determines whether side rails sit over the dark hero
        const midY = window.innerHeight * 0.5;
        setOverHero(rect.top <= midY && rect.bottom >= midY);
      }

      const threshold = Math.max(window.innerHeight * 1.4, 950);
      setVisible(window.scrollY >= threshold);
    };

    checkPosition();
    window.addEventListener("scroll", checkPosition, { passive: true });
    window.addEventListener("resize", checkPosition);
    return () => {
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("resize", checkPosition);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isLightInk = theme === "dark" || overHero;
  const visibilityClass = visible ? "rail-visible" : "rail-hidden";

  return (
    <>
      <aside
        className={`side-rail side-rail-left ${visibilityClass} ${isLightInk ? "rail-light-ink" : "rail-dark-ink"}`}
        aria-label="Scroll to top rail"
        aria-hidden={!visible}
      >
        <button
          type="button"
          className="rail-scroll-btn"
          onClick={scrollToTop}
          title="Scroll to top"
        >
          <span className="rail-vertical-text">Scroll to top</span>
          <span className="rail-line" aria-hidden="true" />
        </button>
      </aside>

      <aside
        className={`side-rail side-rail-right ${visibilityClass} ${isLightInk ? "rail-light-ink" : "rail-dark-ink"}`}
        aria-label="Contact links rail"
        aria-hidden={!visible}
      >
        <div className="rail-icons">
          <a
            href="https://www.linkedin.com/in/vishakha-rathod-developer?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <BsLinkedin size={16} />
          </a>
          <a
            href="https://github.com/vishakhar-07"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <BsGithub size={16} />
          </a>
          <a
            href="https://api.whatsapp.com/send?phone=918103191711"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            title="WhatsApp"
          >
            <FaWhatsapp size={16} />
          </a>
        </div>

        <span className="rail-line" aria-hidden="true" />

        <Link
          to="contact"
          smooth={true}
          offset={-72}
          duration={350}
          className="rail-contact-link"
        >
          <span className="rail-vertical-text">Contact Me</span>
        </Link>
      </aside>
    </>
  );
};

export default SideRails;
