
import React from 'react'
import { projects } from '../data/projects'

const Projects = () => {
  return (
    <section id="projects">
      <div className="container">
        <h2 className="title">Projects</h2>
        <div className="grid grid-3">
          {projects.map((p, i) => (
            <article className="card proj" key={i}>
              <img src={p.img} alt={p.title} />
              <h3 style={{ margin: '12px 0 8px' }}>{p.title}</h3>
              <p className="muted">{p.desc}</p>
              <div style={{ display:'flex', gap:8, flexWrap:'wrap', margin:'10px 0 14px' }}>
                {p.tech.map((t, idx) => <span className="chip" key={idx}>{t}</span>)}
              </div>
              <div style={{ display:'flex', gap:10 }}>
                <a className="btn" href={p.demo} target="_blank" rel="noreferrer">Live</a>
                <a className="btn ghost" href={p.repo} target="_blank" rel="noreferrer">Code</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
