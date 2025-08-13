
import React from 'react'
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'

const Contact = () => {
  return (
    <section id="contact">
      <div className="container">
        <h2 className="title">Contact</h2>
        <p className="muted">I'm open to opportunities and collaborations. Reach me here:</p>
        <div style={{ display:'flex', gap:12, flexWrap:'wrap', marginTop:14 }}>
          <a className="btn" href="mailto:suhanimadammanavar170503@gmail.com"><FaEnvelope /> Email</a>
          <a className="btn ghost" href="https://github.com/suhanipm" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
          <a className="btn ghost" href="https://www.linkedin.com/in/suhani123/" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>
        </div>
      </div>
    </section>
  )
}

export default Contact
