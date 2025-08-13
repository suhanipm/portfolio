
import React from 'react'
import { FaMoon, FaSun, FaGithub, FaLinkedin } from 'react-icons/fa'

const Navbar = ({ theme, setTheme }) => {
  const links = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#resume', label: 'Resume' },
    { href: '#contact', label: 'Contact' },
  ]
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a href="#home" style={{ fontWeight: 800, letterSpacing: '.4px' }}>Suhani PM</a>
        <div className="links">
          {links.map(l => (
            <a key={l.href} href={l.href} className="chip">{l.label}</a>
          ))}
          <a className="chip" href="https://github.com/suhanipm" target="_blank" rel="noreferrer">
            <FaGithub aria-label="GitHub" />
          </a>
          <a className="chip" href="https://www.linkedin.com/in/suhani123/" target="_blank" rel="noreferrer">
            <FaLinkedin aria-label="LinkedIn" />
          </a>
          <button className="chip" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label="Toggle theme">
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
