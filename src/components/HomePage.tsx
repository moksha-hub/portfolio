import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { notes, profile, projects } from '../data/portfolio'
import { GitHubShowcase } from './GitHubShowcase'
import { ResearchShowcase } from './ResearchShowcase'
import { AILab } from './AILab'

export function SectionLabel({ children }: { children: string }) {
  return <p className="section-label mono"><span aria-hidden="true" />{children}</p>
}

export function NoteList() {
  return <div className="note-list">{notes.map((note) => (
    <Link className="note-row" to={'/notes/' + note.slug} key={note.slug}>
      <span className="mono">{note.type}</span>
      <div><h3>{note.title}</h3><p>{note.intro}</p></div>
      <span className="arrow" aria-hidden="true">↗</span>
    </Link>
  ))}</div>
}

function ProjectArt({ id }: { id: string }) {
  return id === 'beatvector' ? (
    <div className="project-art beat-art" aria-hidden="true">
      <div className="art-head mono"><span>BeatVector</span><span>Acoustic fingerprint</span></div>
      <div className="bars">
        {Array.from({ length: 65 }, (_, i) => {
          const envelope = Math.sin(i / 64 * Math.PI)
          const height = 6 + envelope * (22 + 68 * Math.abs(Math.sin(i * 0.56) * Math.cos(i * 0.19)))
          return <i key={i} style={{ height: height + '%', animationDelay: (i % 16) * -0.14 + 's' }} />
        })}
      </div>
      <div className="art-foot mono"><span>DSP → Qdrant</span><span>384 dimensions</span></div>
    </div>
  ) : (
    <div className="project-art fusion-art" aria-hidden="true">
      <div className="art-head mono"><span>MM-HSD</span><span>Late fusion</span></div>
      <div className="fusion-flow mono">
        <div><span>Text · 768D</span><span>Audio · 1024D</span></div>
        <span className="flow-lines" />
        <strong>Fuse</strong><span className="flow-arrow">→</span><span>Classify</span>
      </div>
      <div className="art-foot mono"><span>Two modalities</span><span>5-fold CV</span></div>
    </div>
  )
}

export function HomePage() {
  const reduced = useReducedMotion()

  return (
    <div className="wrap">
      <section className="hero" id="about" tabIndex={-1} aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title" className="reveal">Mokshagna<br /><em>K.</em></h1>
          <p className="hero-intro reveal">I’m a computer science student at <strong>Amrita Vishwa Vidyapeetham</strong>. I work on audio search and multimodal ML, and prototype chatbots and agents to see how different models behave.</p>
          <div className="hero-actions reveal">
            <Link className="button" to="/#projects">Explore my work <span aria-hidden="true">↘</span></Link>
            <Link className="text-link" to="/#ai-lab">AI Lab <span aria-hidden="true">↘</span></Link>
          </div>
        </div>
        <GitHubShowcase />
        <div className="hero-caption mono"><span>B.Tech · Computer Science and Engineering</span><span>India · Class of 2027</span></div>
      </section>

      <section className="section" id="projects" tabIndex={-1}>
        <div className="section-heading"><div><SectionLabel>Projects</SectionLabel><h2>Selected work<span>.</span></h2></div><p>Audio retrieval, multimodal classification, and the systems behind them.</p></div>
        <div className="projects">
          {projects.map((project, index) => (
            <motion.article className="project" key={project.id}
              initial={reduced ? false : { opacity: 0.6, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}>
              <ProjectArt id={project.id} />
              <div className="project-copy">
                <p className="mono project-label">{project.name} / {project.type}</p>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <ul className="stack" aria-label="Technologies">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
                <a className="text-link" href={project.link}>View repository <span aria-hidden="true">↗</span></a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <ResearchShowcase />

      <AILab />

      <section className="section" id="notes" tabIndex={-1}>
        <div className="section-heading"><div><SectionLabel>Writing</SectionLabel><h2>Field notes<span>.</span></h2></div><Link className="text-link" to="/notes">All notes ↗</Link></div>
        <NoteList />
      </section>

      <section className="section experience" id="experience" tabIndex={-1} aria-labelledby="experience-title">
        <div>
          <h2 id="experience-title">Experience<span>.</span></h2>
          <Link className="text-link" to="/skills">Skills and tools ↗</Link>
        </div>
        <div className="experience-timeline">
          <article>
            <p className="mono">Wyreflow Technologies</p>
            <h3>Product Management Intern</h3>
            <p>Used Figma to refine and finalize recruiting platform designs, researched recruiting products, and analyzed go-to-market options.</p>
          </article>
          <article>
            <p className="mono">Open source · 2025</p>
            <h3>Google Summer of Code</h3>
            <p>Participated in Google Summer of Code. My open-source work includes backend systems, data processing, and reproducible documentation.</p>
          </article>
        </div>
      </section>

      <section className="section contact" id="contact" tabIndex={-1}>
        <SectionLabel>Contact</SectionLabel>
        <h2>Let’s talk<span>.</span></h2>
        <a className="button" href={'mailto:' + profile.email}>Email me <span aria-hidden="true">↗</span></a>
      </section>
    </div>
  )
}
