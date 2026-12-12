import React from "react";
import "../WorkExp/WorkExp.css";
import { SiReact } from "react-icons/si";
import { FiAward } from "react-icons/fi";

const TRAINING = {
  role: "MERN Full Stack Training",
  organization: "CodeBetter, Indore",
  period: "Professional Training",
  description:
    "Successfully completed comprehensive hands-on training in MERN Stack development (MongoDB, Express.js, React.js, and Node.js). Built practical projects, handled database management, and learned modern full-stack web development workflows.",
  skills: ["React.js", "Node.js", "Express.js", "MongoDB"],
};

const Training = () => {
  return (
    <section className="work-section reveal" id="training">
      <div className="section-header">
        <span className="section-eyebrow">Practical Learning</span>
        <h2 className="section-title">Training</h2>
        <hr className="section-divider" />
        <p className="section-subtitle">
          Hands-on full-stack training and technical foundation.
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="work-group-label">
            <FiAward size={15} />
            <span>Certified Training</span>
          </div>

          <article className="work-card">
            <div className="work-card-header">
              <div className="d-flex align-items-center gap-3">
                <div className="work-icon-container">
                  <SiReact size={24} />
                </div>
                <div>
                  <h3 className="work-title mb-1">{TRAINING.role}</h3>
                  <p className="work-company mb-0">{TRAINING.organization}</p>
                </div>
              </div>
              <span className="work-period-pill">{TRAINING.period}</span>
            </div>

            <p className="work-description">{TRAINING.description}</p>

            <div className="work-badge-container">
              {TRAINING.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Training;
