
import React from 'react'
import { motion } from 'framer-motion'
import avatar from '../assets/profile.svg'

const Hero = () => {
  return (
    <section id="home">
      <div className="container" style={{ display: 'grid', gap: 20, alignItems: 'center',marginTop:60 }}>
        <motion.img
          src={avatar}
          alt="Profile"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          style={{ width: 140, height: 140, borderRadius: '50%', border: '3px solid var(--border)' }}
        />
        <div>
          <h1 className="title">Hi, I'm Suhani — Frontend Developer</h1>
          <p className="muted">
            I build clean, fast, responsive web apps using React, JavaScript, and modern tooling.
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
