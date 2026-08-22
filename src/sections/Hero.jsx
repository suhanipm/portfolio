import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  FaArrowDown,
  FaArrowRight,
  FaReact,
  FaJsSquare,
  FaGithub,
} from "react-icons/fa";
import { SiMongodb, SiNodedotjs } from "react-icons/si";

import avatar from "../assets/mypic.png";

const Hero = () => {
  const visualRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const visual = visualRef.current;

      if (!visual) return;

      const x = (window.innerWidth / 2 - e.clientX) / 35;
      const y = (window.innerHeight / 2 - e.clientY) / 35;

      visual.style.transform = `
        perspective(1200px)
        rotateY(${x}deg)
        rotateX(${y}deg)
      `;
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section id="home" className="hero">

      <div className="hero-grid" />

      <div className="hero-content">

        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="availability">
            <span className="availability-dot" />
            Available for opportunities
          </div>

          <p className="hero-kicker">
            FRONTEND DEVELOPER
          </p>

          <h1>
            I BUILD
            <span className="gradient-text"> DIGITAL </span>
            <br />
            EXPERIENCES.
          </h1>

          <p className="hero-description">
            I'm Suhani — a developer who turns ideas into
            interactive, responsive and visually memorable
            digital experiences.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="primary-button">
              Explore my work
              <FaArrowRight />
            </a>

            <a href="#contact" className="secondary-button">
              Let's connect
            </a>

          </div>

          <div className="hero-meta">

            <div>
              <strong>10+</strong>
              <span>Technologies</span>
            </div>

            <div>
              <strong>03+</strong>
              <span>Projects</span>
            </div>

            <div>
              <strong>∞</strong>
              <span>Ideas</span>
            </div>

          </div>

        </motion.div>

        <motion.div
          className="hero-visual"
          ref={visualRef}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >

          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="profile-glow" />

          <div className="profile-card">

            <div className="profile-image-wrapper">

              <img
                src={avatar}
                alt="Suhani"
                className="profile-image"
              />

              <div className="profile-shine" />

            </div>

            <div className="profile-info">
              <span>BUILDING WITH</span>
              <strong>CREATIVITY × CODE</strong>
            </div>

          </div>

          <div className="floating-tech tech-react">
            <FaReact />
          </div>

          <div className="floating-tech tech-js">
            <FaJsSquare />
          </div>

          <div className="floating-tech tech-node">
            <SiNodedotjs />
          </div>

          <div className="floating-tech tech-mongo">
            <SiMongodb />
          </div>

          <div className="floating-code">
            <span>&lt;/&gt;</span>
          </div>

          <div className="floating-github">
            <FaGithub />
          </div>

        </motion.div>

      </div>

      <a href="#about" className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <FaArrowDown />
      </a>

    </section>
  );
};

export default Hero;