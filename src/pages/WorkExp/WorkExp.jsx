import React from "react";
import "./WorkExp.css";
import { FiBriefcase } from "react-icons/fi";

const INTERNSHIPS = [
  {
    id: "techforest",
    role: "Web Developer",
    organization: "Techforest Software Pvt. Ltd., Indore",
    period: "11 Nov 2026 – Present",
    points: [
      {
        label: "Full-Stack Features & UI:",
        text: "Developing responsive frontend views and full-stack modules using React.js, Node.js, and Express.js for real-world client workflows.",
      },
      {
        label: "REST APIs & Database:",
        text: "Designing and integrating RESTful APIs with MongoDB schemas, CRUD operations, and query handling to keep client-server data flow reliable.",
      },
      {
        label: "Deployment & Bug Fixes:",
        text: "Managing environment variables, production build/deployment steps, and resolving live UI/API issues quickly.",
      },
    ],
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "RESTful APIs", "Deployment"],
  },
  {
    id: "annova",
    role: "MERN Full Stack Intern",
    organization: "Annova Solutions Pvt. Ltd., Indore",
    period: "01 April 2026 – 30 September 2026",
    points: [
      {
        label: "MERN Stack Development:",
        text: "Built and maintained full-stack web application features using MongoDB, Express.js, React.js, and Node.js across a 6-month full-time internship.",
      },
      {
        label: "Frontend & API Integration:",
        text: "Created reusable React components, handled form states/routing, and connected frontend interfaces with backend endpoints.",
      },
      {
        label: "Database & Debugging:",
        text: "Worked with MongoDB collections, tested API responses, and debugged layout and functional issues during development cycles.",
      },
    ],
    skills: ["MongoDB", "Express.js", "React.js", "Node.js", "MERN Stack"],
  },
];

const WorkExp = () => {
  return (
    <section className="work-section reveal" id="work-experience">
      <div className="section-header">
        <span className="section-eyebrow">Professional Journey</span>
        <h2 className="section-title">Work Experience</h2>
        <hr className="section-divider" />
        <p className="section-subtitle">
          Internship experience building full-stack web applications and APIs.
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="work-group-label">
            <FiBriefcase size={15} />
            <span> Experience</span>
          </div>

          <div className="work-stack">
            {INTERNSHIPS.map((item) => (
              <article key={item.id} className="work-card">
                <div className="work-card-header">
                  <div className="d-flex align-items-center gap-3">
                    <div className="work-icon-container">
                      <FiBriefcase size={22} />
                    </div>
                    <div>
                      <h3 className="work-title mb-1">{item.role}</h3>
                      <p className="work-company mb-0">{item.organization}</p>
                    </div>
                  </div>
                  <span className="work-period-pill">{item.period}</span>
                </div>

                <ul className="work-points">
                  {item.points.map((point) => (
                    <li key={point.label}>
                      <strong>{point.label}</strong> {point.text}
                    </li>
                  ))}
                </ul>

                <div className="work-badge-container">
                  {item.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExp;
