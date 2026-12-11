import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { notes } from '../data/portfolio'
import { NoteList, SectionLabel } from './HomePage'

export function NotesPage() {
  return <div className="wrap inner-page reveal">
    <Link className="text-link" to="/">← Home</Link>
    <div className="inner-heading"><SectionLabel>Writing</SectionLabel><h1>Field notes<span>.</span></h1><p>Technical notes on the decisions behind my projects.</p></div>
    <NoteList />
  </div>
}

export function NotePage() {
  const { slug } = useParams()
  const note = notes.find((entry) => entry.slug === slug)
  useEffect(() => {
    if (!note) return
    document.title = note.title + ' · Mokshagna K.'
    return () => { document.title = 'Mokshagna K. — Applied ML & Data Systems' }
  }, [note])

  if (!note) return <NotFound />
  return <article className="wrap inner-page reading reveal">
    <Link className="text-link" to="/notes">← All field notes</Link>
    <header className="inner-heading"><SectionLabel>{note.type}</SectionLabel><h1>{note.title}</h1><p>{note.intro}</p></header>
    <div className="note-body">{note.sections.map((section) => <section key={section.title}><h2>{section.title}</h2><p>{section.body}</p></section>)}</div>
  </article>
}

export function NotFound() {
  return <div className="wrap inner-page">
    <div className="inner-heading"><SectionLabel>404</SectionLabel><h1>Page unavailable<span>.</span></h1></div>
    <Link className="button" to="/">Return home ↗</Link>
  </div>
}
