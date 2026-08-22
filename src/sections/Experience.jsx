import React from "react";
import binariedLogo from "../assets/binaried_technologies_logo.jpeg";
import { motion } from "framer-motion";
import {
  FaArrowUpRightFromSquare,
  FaCode,
  FaLaptopCode,
} from "react-icons/fa6";

const Experience = () => {
  return (
    <section id="experience" className="section experience-section">

      <div className="section-heading">
        <span className="section-number">02 — EXPERIENCE</span>

        <h2>
          Real-world
          <span className="gradient-text"> experience.</span>
        </h2>

        <p>
          Four months of hands-on software development experience,
          working with real-world applications and modern web technologies.
        </p>
      </div>

      <motion.div
        className="experience-card"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >

        {/* Background number */}
        <div className="experience-bg-number">
          04
        </div>

        {/* Top */}
        <div className="experience-top">

          <div className="experience-company">
            <div className="company-icon">
  <img src={binariedLogo} alt="Binaried Technologies" />
</div>

            <div>
              <span className="experience-label">
                SOFTWARE DEVELOPMENT INTERN
              </span>

              <h3>Binaried Technologies Pvt. Ltd.</h3>
            </div>
          </div>

          <div className="experience-duration">
            <span>04 MONTHS</span>
            <small>Industry Experience</small>
          </div>

        </div>

        {/* Divider */}
        <div className="experience-line" />

        {/* Content */}
        <div className="experience-content">

          <div className="experience-description">

            <span className="mini-label">
              WHAT I WORKED ON
            </span>

            <p>
              Contributed to real-world software development,
              gaining hands-on experience with frontend and backend
              development, application functionality and modern
              development workflows.
            </p>

            <a
              href="#resume"
              className="experience-link"
            >
              View my resume
              <FaArrowUpRightFromSquare />
            </a>

          </div>

          <div className="experience-stack">

            <span className="mini-label">
              TECHNOLOGY STACK
            </span>

            <div className="stack-list">
              <span>React</span>
              <span>JavaScript</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>MongoDB</span>
              <span>REST APIs</span>
            </div>

          </div>

        </div>

        {/* Bottom */}
        <div className="experience-bottom">

          <div>
            <FaLaptopCode />
            <span>REAL-WORLD DEVELOPMENT</span>
          </div>

          <span className="experience-year">
            2026
          </span>

        </div>

      </motion.div>

    </section>
  );
};

export default Experience;