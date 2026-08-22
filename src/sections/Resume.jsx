import React from "react";
import { FaArrowDown } from "react-icons/fa6";
import resume from "../assets/suhani-aseb.pdf";

const Resume = () => {
  return (
    <section id="resume" className="resume-section">

      <div className="resume-inner">

        <div>

          <span className="section-number">
            05 — RESUME
          </span>

          <h2>
            Want the
            <br />
            <span className="gradient-text">full story?</span>
          </h2>

        </div>

        <div className="resume-right">

          <p>
            Take a look at my experience, education,
            technical skills and projects.
          </p>

          <a
            href={resume}
            download
            className="resume-button"
          >
            Download Resume
            <FaArrowDown />
          </a>

        </div>

      </div>

    </section>
  );
};

export default Resume;