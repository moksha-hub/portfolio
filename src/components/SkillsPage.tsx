import { Link } from 'react-router-dom'
import { skillGroups } from '../data/portfolio'
import { SectionLabel } from './HomePage'

export function SkillsPage() {
  return <div className="wrap inner-page reveal">
    <Link className="text-link" to="/#about">← About</Link>
    <div className="inner-heading"><SectionLabel>Toolkit</SectionLabel><h1>Skills<span>.</span></h1><p>The languages, models, and tools I use to build and evaluate software.</p></div>
    <div className="skills-grid">{skillGroups.map((group) => <section key={group.title}><h2>{group.title}</h2><ul className="stack">{group.items.map((item) => <li key={item}>{item}</li>)}</ul></section>)}</div>
  </div>
}
