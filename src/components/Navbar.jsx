import React, { useEffect, useState } from "react";
import {
  FaMoon,
  FaSun,
  FaGithub,
  FaLinkedin,
  FaArrowRight,
} from "react-icons/fa";

const Navbar = ({ theme, setTheme }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Work" },
    { href: "#skills", label: "Skills" },
  ];

  return (
    <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="nav-inner">

        <a href="#home" className="logo">
          <span className="logo-mark">S</span>
          <span className="logo-name">SUHANI</span>
        </a>

        <div className="nav-links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">

          <a
            href="https://github.com/suhanipm"
            target="_blank"
            rel="noreferrer"
            className="nav-icon"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/suhani123/"
            target="_blank"
            rel="noreferrer"
            className="nav-icon"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <button
            className="theme-toggle"
            onClick={() =>
              setTheme(theme === "light" ? "dark" : "light")
            }
            aria-label="Toggle theme"
          >
            <span>
              {theme === "light" ? <FaMoon /> : <FaSun />}
            </span>
          </button>

          <a href="#contact" className="nav-contact">
            Let's talk
            <FaArrowRight />
          </a>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;