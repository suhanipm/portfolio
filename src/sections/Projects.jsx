import React from "react";
import { motion } from "framer-motion";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import { projects } from "../data/projects";

const Projects = () => {
  return (
    <section id="projects" className="section projects-section">

      <div className="section-heading projects-heading">

        <span className="section-number">03 — SELECTED WORK</span>

        <h2>
          Things I've
          <span className="gradient-text"> built.</span>
        </h2>

        <p>
          A selection of projects where design meets engineering.
        </p>

      </div>

      <div className="projects-stack">

        {projects.map((project, index) => (

          <motion.article
            className="project-showcase"
            key={project.title}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
          >

            <div className="project-number">
              0{index + 1}
            </div>

            <div className="project-info">

              <span className="project-category">
                {index === 0
                  ? "FULL STACK APPLICATION"
                  : index === 1
                  ? "PERSONAL WEBSITE"
                  : "REACT APPLICATION"}
              </span>

              <h3>{project.title}</h3>

              <p>{project.desc}</p>

              <div className="project-tech">

                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}

              </div>

              <div className="project-links">

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link primary"
                >
                  Live project
                  <FaArrowUpRightFromSquare />
                </a>

                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  <FaGithub />
                  Source
                </a>

              </div>

            </div>

            <div className="project-image-wrapper">

              <div className="project-image-glow" />

              <div className="project-image-card">

                <img
                  src={project.img}
                  alt={project.title}
                />

                <div className="image-overlay">
                  <span>VIEW PROJECT ↗</span>
                </div>

              </div>

            </div>

          </motion.article>

        ))}

      </div>

    </section>
  );
};

export default Projects;