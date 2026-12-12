import React from "react";
import "./TechStack.css";
import { TechStackList } from "../../Utils/TechStackList";

const TechStack = () => {
  return (
    <section className="techstack-section reveal" id="techstack">
      <div className="section-header">
        <span className="section-eyebrow">Skills &amp; Tools</span>
        <h2 className="section-title">Technologies Stack</h2>
        <hr className="section-divider" />
        <p className="section-subtitle">
          Programming languages, frameworks, databases, and full-stack tools I work with.
        </p>
      </div>

      <div className="row g-3">
        {TechStackList.map((tech) => (
          <div key={tech._id} className="col-6 col-md-4 col-lg-3">
            <div className="tech-card">
              <tech.icon className="tech-icon" />
              <span className="tech-name">{tech.name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
