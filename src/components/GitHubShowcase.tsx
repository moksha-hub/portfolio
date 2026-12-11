import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/portfolio'

const badges = [
  { name: 'Pull Shark', file: 'pull-shark', tier: 'Bronze' },
  { name: 'Pair Extraordinaire', file: 'pair-extraordinaire' },
  { name: 'YOLO', file: 'yolo' },
  { name: 'Quickdraw', file: 'quickdraw' },
]

const assets = import.meta.env.BASE_URL + 'github/'

export function GitHubShowcase() {
  const reduced = useReducedMotion()
  return (
    <section className="github-showcase reveal" aria-labelledby="github-heading">
      <div className="github-profile">
        <img src={assets + 'avatar.png'} width={56} height={56} alt="GitHub profile avatar" />
        <div><h2 id="github-heading">GitHub achievements</h2><p className="mono">@moksha-hub</p></div>
        <a className="github-profile-link" href={profile.github + '?tab=achievements'} aria-label="View achievements on GitHub">↗</a>
      </div>
      <ul className="badge-grid">
        {badges.map((badge, index) => (
          <motion.li key={badge.file}
            initial={reduced ? false : { opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.48, delay: reduced ? 0 : 0.18 + index * 0.09, ease: [0.22, 1, 0.36, 1] }}>
            <img src={assets + badge.file + '.png'} width={90} height={90} alt="" />
            <strong>{badge.name}</strong>
            {badge.tier && <small className="mono">{badge.tier}</small>}
          </motion.li>
        ))}
      </ul>
      <a className="github-caption mono" href={profile.github + '?tab=achievements'}>View on GitHub <span aria-hidden="true">↗</span></a>
    </section>
  )
}
