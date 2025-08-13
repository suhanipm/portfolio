
import React from 'react'
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNode, FaGitAlt } from 'react-icons/fa'
import { SiMysql, SiMongodb, SiSpringboot, SiVite } from 'react-icons/si'

const Skill = ({ icon, label }) => (
  <div className="card" style={{ display:'flex', alignItems:'center', gap:12, padding:16 }}>
    <span style={{ fontSize: 24 }}>{icon}</span>
    <span style={{ fontWeight: 600 }}>{label}</span>
  </div>
)

const Skills = () => {
  return (
    <section id="skills">
      <div className="container">
        <h2 className="title">Skills</h2>
        <div className="grid grid-3">
          <Skill icon={<FaHtml5 />} label="HTML5" />
          <Skill icon={<FaCss3Alt />} label="CSS3" />
          <Skill icon={<FaJs />} label="JavaScript" />
          <Skill icon={<FaReact />} label="React" />
          <Skill icon={<SiVite />} label="Vite" />
          <Skill icon={<FaGitAlt />} label="Git & GitHub" />
          <Skill icon={<SiSpringboot />} label="Spring Boot (Basics)" />
          <Skill icon={<SiMongodb />} label="MongoDB" />
          <Skill icon={<SiMysql />} label="MySQL" />
          <Skill icon={<FaNode />} label="Node.js (Basics)" />
        </div>
      </div>
    </section>
  )
}

export default Skills
