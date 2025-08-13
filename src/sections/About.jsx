
import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <section id="about">
      <div className="container">
        <h2 className="title">About Me</h2>
        <motion.p
          className="muted"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .5 }}
        >
          I'm a fresher and a passionate frontend developer. I've built multiple projects using React,
          JavaScript, HTML, and CSS. I'm comfortable with Git, REST APIs, and responsive design.
          I'm actively looking for opportunities where I can grow and contribute.
        </motion.p>
      </div>
    </section>
  )
}

export default About
