import React from "react";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-logo">
        SUHANI<span>.</span>
      </div>

      <p>
        Designed & built with React.
      </p>

      <span>
        © {new Date().getFullYear()} Suhani
      </span>

    </footer>
  );
};

export default Footer;