import React from "react";
import { motion } from "framer-motion";
import {
  FaCode,
  FaLaptopCode,
  FaLightbulb,
  FaRocket,
} from "react-icons/fa";

const About = () => {
  const items = [
    {
      icon: <FaCode />,
      number: "01",
      title: "Clean Code",
      text: "Writing maintainable and scalable interfaces with modern development practices.",
    },
    {
      icon: <FaLightbulb />,
      number: "02",
      title: "Creative Thinking",
      text: "I enjoy turning simple concepts into interfaces that feel alive and intuitive.",
    },
    {
      icon: <FaLaptopCode />,
      number: "03",
      title: "User Focused",
      text: "Every interface should feel fast, responsive and effortless to use.",
    },
    {
      icon: <FaRocket />,
      number: "04",
      title: "Always Learning",
      text: "Constantly exploring new technologies, tools and better ways to build.",
    },
  ];

  return (
    <section id="about" className="section about-section">

      <div className="section-heading">

        <span className="section-number">01 — ABOUT</span>

        <h2>
          More than
          <span className="gradient-text"> just code.</span>
        </h2>

        <p>
          I'm a Computer Science graduate and frontend developer
          passionate about creating digital experiences that are
          both functional and visually engaging.
        </p>

      </div>

      <div className="about-grid">

        {items.map((item, index) => (
          <motion.div
            className="about-card"
            key={item.number}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.1,
            }}
          >

            <span className="about-number">
              {item.number}
            </span>

            <div className="about-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.text}</p>

          </motion.div>
        ))}

      </div>

    </section>
  );
};

export default About;