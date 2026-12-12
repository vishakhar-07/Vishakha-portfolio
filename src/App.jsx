import { useEffect } from "react";
import Layout from "./components/Layout/Layout";
import SideRails from "./components/SideRails/SideRails";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Educations from "./pages/Educations/Educations";
import Project from "./pages/Projects/Projects";
import TechStack from "./pages/TechStack/TechStack";
import Training from "./pages/Training/Training";
import Certifications from "./pages/Certifications/Certifications";
import WorkExp from "./pages/WorkExp/WorkExp";
import ScrollToTop from "react-scroll-to-top";
import { FiMail } from "react-icons/fi";
import { useTheme } from "./context/ThemeContext";

function App() {
  const [theme] = useTheme();

  useEffect(() => {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div id={theme}>
        <SideRails />
        <Layout />
        <main className="main-sections">
          <About />
          <Educations />
          <TechStack />
          <Project />
          <WorkExp />
          <Training />
          <Certifications />
          <Contact />
        </main>

        <footer className="site-footer">
          <div className="site-footer-inner">
            <div className="footer-connect">
              <span className="footer-connect-label">Connect with me</span>
              <a
                href="mailto:rvishakha901@gmail.com"
                className="footer-email-link"
              >
                <FiMail size={16} />
                <span>rvishakha901@gmail.com</span>
              </a>
            </div>

            <div className="footer-divider" />

            <p className="footer-copy mb-0">
              &copy; 2026 Vishakha Rathod. All rights reserved.
            </p>
          </div>
        </footer>
      </div>

      {/* Compact floating scroll-to-top for smaller viewports where side rails hide */}
      <div className="d-xl-none">
        <ScrollToTop
          smooth
          top={950}
          color="#ffffff"
          style={{
            backgroundColor: "#111111",
            borderRadius: "50%",
            border: "1px solid #3f3f46",
            boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
          }}
        />
      </div>
    </>
  );
}

export default App;
