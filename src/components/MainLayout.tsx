import { useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { profile } from '../data/portfolio'

const navigation = [
  { name: 'Work', href: '/#projects' },
  { name: 'Research', href: '/#research' },
  { name: 'Notes', href: '/notes' },
  { name: 'About', href: '/#about' },
]

export function MainLayout() {
  const location = useLocation()
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') === 'ink' ? 'ink' : 'paper')
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    const target = document.getElementById(location.hash.slice(1))
    target?.scrollIntoView()
    target?.focus({ preventScroll: true })
  }, [location.pathname, location.hash, location.key])

  return (
    <>
      <a className="skip" href="#main-content">Skip to content</a>
      <motion.div className="progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
      <header className="site-header">
        <div className="wrap header-inner">
          <Link to="/" className="wordmark" aria-label="Mokshagna K. home"><span>mk<span>.</span></span></Link>
          <nav aria-label="Primary">
            {navigation.map(({ name, href }) => href.includes('#')
              ? <Link key={name} to={href} aria-current={location.hash && href.endsWith(location.hash) ? 'location' : undefined}>{name}</Link>
              : <NavLink key={name} to={href}>{name}</NavLink>)}
          </nav>
          <button type="button" className="theme-control mono" aria-label={'Switch to ' + (theme === 'paper' ? 'Ink' : 'Paper') + ' theme'} onClick={() => setTheme(theme === 'paper' ? 'ink' : 'paper')}>
            <span aria-hidden="true">◐</span><span>{theme === 'paper' ? 'Paper' : 'Ink'}</span>
          </button>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}><Outlet key={location.pathname} /></main>
      <footer className="wrap site-footer">
        <Link className="wordmark" to="/" aria-label="Mokshagna K. home"><span>mk<span>.</span></span></Link>
        <span>{profile.name} · India</span>
        <div><a href={profile.github}>GitHub ↗</a><a href={profile.linkedin}>LinkedIn ↗</a></div>
      </footer>
    </>
  )
}
