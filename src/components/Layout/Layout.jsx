import React, { useState } from "react";
import { Link } from "react-scroll";
import { BsFillSunFill, BsMoonFill } from "react-icons/bs";
import { FiMenu, FiX } from "react-icons/fi";
import { useTheme } from "../../context/ThemeContext";
import Home from "../../pages/Home/Home";
import "./Layout.css";

const NAV_ITEMS = [
  { to: "home", label: "Home" },
  { to: "about", label: "About" },
  { to: "education", label: "Education" },
  { to: "techstack", label: "Tech Stack" },
  { to: "project", label: "Projects" },
  { to: "work-experience", label: "Experience" },
  { to: "training", label: "Training" },
  { to: "certifications", label: "Certifications" },
  { to: "contact", label: "Contact" },
];

const Layout = () => {
  const [theme, setTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <>
      <header className="site-navbar">
        <div className="site-navbar-inner">
          <Link
            to="home"
            smooth={true}
            duration={400}
            className="brand-wordmark"
            onClick={() => setMenuOpen(false)}
          >
            Vishakha Rathod<span className="brand-dot">.</span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                spy={true}
                smooth={true}
                offset={-72}
                duration={300}
                activeClass="nav-active"
                className="desktop-nav-link"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="navbar-actions">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={handleTheme}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              title={theme === "light" ? "Dark Mode" : "Light Mode"}
            >
              {theme === "light" ? <BsMoonFill size={16} /> : <BsFillSunFill size={16} />}
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mobile-dropdown" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                spy={true}
                smooth={true}
                offset={-64}
                duration={300}
                activeClass="nav-active"
                className="mobile-dropdown-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <Home />
    </>
  );
};

export default Layout;
