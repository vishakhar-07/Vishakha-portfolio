import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about-section reveal" id="about">
      <div className="about-card">
        <div className="row align-items-center g-4">
          <div className="col-lg-5 col-md-5">
            <div className="about-img">
              <img src="/profilepic3.png" alt="Vishakha profile" />
            </div>
          </div>

          <div className="col-lg-7 col-md-7 about-content">
            <span className="about-eyebrow"></span>
            <h1>About Me</h1>
            <p>
              Hello! I am a passionate and dedicated MERN Stack &amp; Full Stack
              Developer with a strong enthusiasm for building responsive,
              user-friendly, and dynamic web applications. Having completed
              comprehensive hands-on training from CodeBetter, I have built a
              solid foundation in modern development methodologies utilizing
              MongoDB, Express.js, React.js, and Node.js. I enjoy transforming
              complex problems into clean, scalable code and quickly learning new
              technological concepts. I am eager to join a growth-oriented team
              where I can apply my technical skills to contribute meaningfully
              to real-world projects.
            </p>
            <div className="about-tags">
              <span>MERN Stack</span>
              <span>Clean Architecture</span>
              <span>Responsive UI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
