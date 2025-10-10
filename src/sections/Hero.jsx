
import React from 'react'
import { motion } from 'framer-motion'
import avatar from '../assets/mypic.jpg'

const Hero = () => {
  return (
    <section id="home">
      <div className="container" style={{ display: 'grid', gap: 20, alignItems: 'center',marginTop:60 }}>
        
        <div>
          <h1 className="title">Hi, I'm Suhani — Frontend Developer</h1>
          <p className="muted">
            I build clean, fast, responsive websites using React, JavaScript, and modern tooling.
            I love turning ideas into delightful user experiences.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
            <a href="#projects" className="btn">View my work</a>
            <a href="#contact" className="btn ghost">Contact me</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
