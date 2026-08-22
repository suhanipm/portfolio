import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiMysql,
  SiMongodb,
  SiSpringboot,
  SiVite,
  SiExpress,
  SiFigma,
} from "react-icons/si";

const skills = [
  {
    name: "JavaScript",
    icon: <FaJs />,
    category: "LANGUAGE",
    orbit: "outer",
    position: "top",
  },
  {
    name: "React",
    icon: <FaReact />,
    category: "FRONTEND",
    orbit: "inner",
    position: "topRight",
  },
  {
    name: "Node.js",
    icon: <FaNodeJs />,
    category: "BACKEND",
    orbit: "outer",
    position: "right",
  },
  {
    name: "MongoDB",
    icon: <SiMongodb />,
    category: "DATABASE",
    orbit: "inner",
    position: "bottomRight",
  },
  {
    name: "Express",
    icon: <SiExpress />,
    category: "BACKEND",
    orbit: "outer",
    position: "bottom",
  },
  {
    name: "HTML5",
    icon: <FaHtml5 />,
    category: "FRONTEND",
    orbit: "inner",
    position: "bottomLeft",
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt />,
    category: "FRONTEND",
    orbit: "outer",
    position: "left",
  },
  {
    name: "Git",
    icon: <FaGitAlt />,
    category: "TOOLS",
    orbit: "inner",
    position: "topLeft",
  },
  {
    name: "MySQL",
    icon: <SiMysql />,
    category: "DATABASE",
    orbit: "outer",
    position: "topLeft",
  },
  {
    name: "Figma",
    icon: <SiFigma />,
    category: "TOOLS",
    orbit: "inner",
    position: "right",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section skills-section">

      <div className="section-heading">

        <span className="section-number">
          04 — TOOLKIT
        </span>

        <h2>
          My digital
          <span className="gradient-text"> arsenal.</span>
        </h2>

        <p>
          Technologies I use to turn ideas into working products.
        </p>

      </div>

      <div className="skills-universe">

        {/* Background glow */}
        <div className="universe-glow" />

        {/* Orbital rings */}
        <div className="skill-ring ring-outer" />
        <div className="skill-ring ring-inner" />

        {/* Decorative orbit dots */}
        <span className="orbit-dot dot-one" />
        <span className="orbit-dot dot-two" />
        <span className="orbit-dot dot-three" />
        <span className="orbit-dot dot-four" />

        {/* Center */}
        <motion.div
          className="skills-core"
          animate={{
            boxShadow: [
              "0 0 35px rgba(139,92,246,.15)",
              "0 0 75px rgba(139,92,246,.3)",
              "0 0 35px rgba(139,92,246,.15)",
            ],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
        >

          <div className="core-small-label">
            MY
          </div>

          <div className="core-title">
            STACK
          </div>

          <div className="core-line" />

          <div className="core-subtitle">
            ALWAYS
            <br />
            LEARNING
          </div>

        </motion.div>

        {/* Skills */}
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            className={`skill-node ${skill.position} ${skill.orbit}`}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: index * 0.08,
              duration: 0.5,
              type: "spring",
            }}
          >

            <div className="skill-card">

              <div className="skill-icon">
                {skill.icon}
              </div>

              <div className="skill-details">

                <strong>
                  {skill.name}
                </strong>

                <span>
                  {skill.category}
                </span>

              </div>

            </div>

          </motion.div>
        ))}

      </div>

      <div className="skills-bottom-message">

        <span className="message-symbol">✦</span>

        <div>
          <strong>
            Always learning. Always building.
          </strong>

          <p>
            Exploring new technologies to create better digital experiences.
          </p>
        </div>

      </div>

    </section>
  );
};

export default Skills;