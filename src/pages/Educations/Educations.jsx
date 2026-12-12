import React from "react";
import "./Educations.css";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { MdSchool } from "react-icons/md";

const Educations = () => {
  return (
    <section className="education-section reveal" id="education">
      <div className="section-header">
        <span className="section-eyebrow">Academic Background</span>
        <h2 className="section-title">Education Details</h2>
        <hr className="section-divider" />
      </div>

      <VerticalTimeline lineColor="#d4d4d8">
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          date="2023 - 2025"
          iconStyle={{ background: "#111111", color: "#ffffff", boxShadow: "0 0 0 4px #ffffff" }}
          icon={<MdSchool />}
        >
          <h3 className="vertical-timeline-element-title">M.Sc. Computer Science</h3>
          <h4 className="vertical-timeline-element-subtitle">
            Modak Institute Of Technology and Management, Khargone MP
          </h4>
          <p>
            <strong>Focus:</strong> Core Computer Science, Software Engineering, &amp; Programming
            <br />
            Pursuing post-graduation to build deep technical expertise in software
            development, data structures, and modern full-stack web technologies.
          </p>
        </VerticalTimelineElement>

        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          date="2020 - 2023"
          iconStyle={{ background: "#111111", color: "#ffffff", boxShadow: "0 0 0 4px #ffffff" }}
          icon={<MdSchool />}
        >
          <h3 className="vertical-timeline-element-title">
            Bachelor of Science (B.Sc. Biology)
          </h3>
          <h4 className="vertical-timeline-element-subtitle">PG College, Khargone MP</h4>
          <p>
            <strong>Major:</strong> Biology / Life Sciences
            <br />
            Completed graduation with a strong academic foundation, analytical skills,
            and a disciplined approach towards learning, which later transitioned into
            a passion for software development and programming.
          </p>
        </VerticalTimelineElement>

        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          date="2018- 2019"
          iconStyle={{ background: "#111111", color: "#ffffff", boxShadow: "0 0 0 4px #ffffff" }}
          icon={<MdSchool />}
        >
          <h3 className="vertical-timeline-element-title">Higher Secondary</h3>
          <h4 className="vertical-timeline-element-subtitle">
            Rishikul Vidhya Vihar, Khargone MP
          </h4>
          <p>
            <strong>Stream:</strong> Science (PCB)
            <br />
            Completed higher secondary education with a focus on core subjects,
            building a strong academic discipline and analytical foundation.
            <br />
            <strong>Percentage:</strong> 80.2%
          </p>
        </VerticalTimelineElement>

        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          date="2016-2017"
          iconStyle={{ background: "#111111", color: "#ffffff", boxShadow: "0 0 0 4px #ffffff" }}
          icon={<MdSchool />}
        >
          <h3 className="vertical-timeline-element-title">Secondary School (10th)</h3>
          <h4 className="vertical-timeline-element-subtitle">
            Rishikul Vidhya Vihar, Khargone MP
          </h4>
          <p>
            <strong>Board:</strong> MP Board
            <br />
            Completed secondary education with a strong academic foundation and active
            participation in school activities.
            <br />
            <strong>Percentage:</strong> 76%
          </p>
        </VerticalTimelineElement>
      </VerticalTimeline>
    </section>
  );
};

export default Educations;
