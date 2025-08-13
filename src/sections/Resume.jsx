
import React from 'react'
import resume from '../assets/SuhanifullstackC.pdf'

const Resume = () => {
  return (
    <section id="resume">
      <div className="container">
        <h2 className="title">Resume</h2>
        <p className="muted">Download my latest resume as a PDF.</p>
        <div style={{ marginTop: 12 }}>
          <a className="btn" href={resume} download>Download Resume</a>
        </div>
      </div>
    </section>
  )
}

export default Resume
