import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import "./Projects.css";

const PROJECTS = [
  {
    id: "task-management",
    category: "Full Stack",
    title: "Task Management App",
    description:
      "Full-stack application with user authentication, task creation, updates, and status tracking stored in MongoDB.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    liveUrl: "https://task-management-7y26nqt0f-vishakha-projects.vercel.app/",
    image: "/image.png",
  },
  {
    id: "atulya-vidyalaya",
    category: "Web App",
    title: "Atulya Vidyalaya Website",
    description:
      "Responsive school website for Atulya Vidyalaya Gogawa featuring admissions enquiry, academics, gallery, and bilingual support.",
    tech: ["React.js", "JavaScript", "CSS3", "Responsive UI"],
    liveUrl: "https://atulyavidyalaya-website.vercel.app/",
    image: "/atulya-vidyalaya.jpg",
  },
  {
    id: "sweet-oven-bakery",
    category: "Full Stack",
    title: "Sweet Oven Bakery Website",
    description:
      "Interactive bakery website showcasing custom cakes, pastries, and chocolates with category browsing and order flow.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    liveUrl: "https://new-bakery-website.vercel.app/",
    image: "/sweet-oven-bakery.jpg",
  },
];

const Project = () => {
  return (
    <section className="project-section reveal" id="project">
      <div className="section-header">
        <span className="section-eyebrow">Selected Work</span>
        <h2 className="section-title">Top Recent Projects</h2>
        <hr className="section-divider" />
        <p className="section-subtitle">
          Live web applications built with modern React and MERN stack workflows.
        </p>
      </div>

      <div className="row g-4">
        {PROJECTS.map((item) => (
          <div className="col-md-4" key={item.id}>
            <article className="project-card">
              <div className="project-preview">
                <span className="project-category-badge">{item.category}</span>
                <img src={item.image} alt={item.title} />
              </div>

              <div className="project-body">
                <h3 className="project-title">{item.title}</h3>
                <p className="project-desc">{item.description}</p>

                <div className="project-tech-list">
                  {item.tech.map((t) => (
                    <span key={t} className="project-tech-tag">
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  className="project-link-btn"
                  href={item.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo <FiArrowUpRight size={15} />
                </a>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Project;
