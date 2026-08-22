import React from "react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

const Contact = () => {
  return (
    <section id="contact" className="contact-section">

      <div className="contact-glow" />

      <span className="section-number">
        06 — CONTACT
      </span>

      <h2>
        Let's build
        <br />
        something
        <span className="gradient-text"> unforgettable.</span>
      </h2>

      <p>
        Have an opportunity, idea or just want to say hello?
        My inbox is always open.
      </p>

      <a
        href="mailto:suhanimadammanavar170503@gmail.com"
        className="email-big"
      >
        suhanimadammanavar170503@gmail.com
        <FaArrowUpRightFromSquare />
      </a>

      <div className="contact-socials">

        <a
          href="https://github.com/suhanipm"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/suhani123/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
          LinkedIn
        </a>

        <a href="mailto:suhanimadammanavar170503@gmail.com">
          <FaEnvelope />
          Email
        </a>

      </div>

    </section>
  );
};

export default Contact;