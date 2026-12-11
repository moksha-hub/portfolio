import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const topics = [
  {
    label: 'Method',
    title: 'How the models were compared',
    points: [
      'Evaluated eight classifiers across Civil Comments, Davidson–Hate, and a video transcript corpus.',
      'Compared RoBERTa and DistilRoBERTa with other classifiers, including Random Forest, and evaluated a stacking ensemble.',
      'Used SHAP to inspect which features contributed to individual predictions.',
    ],
  },
  {
    label: 'Findings',
    title: 'Where stacking improved on RoBERTa',
    points: [
      'The stacking ensemble exceeded RoBERTa on weighted F1 for the two larger corpora, Civil Comments and Davidson–Hate.',
      'The study reported Matthews correlation coefficient (MCC) alongside weighted F1. MCC accounts for all four outcomes of binary classification and helps assess performance when class sizes differ.',
    ],
  },
  {
    label: 'Limitations',
    title: 'What to check before transferring a model',
    points: [
      'The manuscript examined class imbalance and the limits of transferring results between datasets. A score on one corpus does not establish that performance transfers to another.',
      'Bootstrap confidence intervals were used to study uncertainty. SHAP was used to inspect individual predictions alongside the aggregate scores.',
    ],
  },
]

const results = [
  { name: 'Civil Comments', f1: 0.9078, mcc: 0.8144 },
  { name: 'Davidson–Hate', f1: 0.8970, mcc: 0.6388 },
]

export function ResearchShowcase() {
  const [selected, setSelected] = useState(0)
  const reduced = useReducedMotion()
  const topic = topics[selected]

  return (
    <section className="section research-feature" id="research" tabIndex={-1} aria-labelledby="research-heading">
      <div className="research-intro">
        <p className="section-label mono"><span aria-hidden="true" />Research manuscript</p>
        <h2 id="research-heading">Hybrid Explainable Hate Speech Detection Using Transformer Ensembles<span>.</span></h2>
        <p>The study asked whether a stacked classifier could improve hate speech detection across comments and video transcripts, and used SHAP to examine why individual predictions were made.</p>
      </div>
      <div className="research-grid">
        <div className="research-explorer">
          <div className="research-options" role="group" aria-label="Explore the manuscript">
            {topics.map(({ label }, index) => (
              <button key={label} type="button" aria-controls="research-details" aria-pressed={selected === index} onClick={() => setSelected(index)}>{label}</button>
            ))}
          </div>
          <div id="research-details" aria-live="polite">
            <motion.div key={topic.label} className="research-details"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}>
              <h3>{topic.title}</h3>
              <ul>{topic.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </motion.div>
          </div>
        </div>
        <div className="research-results">
          <h3>Stacking ensemble results</h3>
          <p className="mono">Score scale · 0 to 1</p>
          {results.map(({ name, f1, mcc }, index) => (
            <div className="research-dataset" key={name}>
              <h4>{name}</h4>
              <dl>{([{ label: 'Weighted F1', value: f1 }, { label: 'MCC', value: mcc }]).map(({ label, value }) => (
                <div className="research-metric" key={label}>
                  <dt>{label}</dt><dd className="mono">{value.toFixed(4)}</dd>
                  <div className="metric-track" aria-hidden="true">
                    <motion.span initial={{ scaleX: reduced ? value : 0 }}
                      whileInView={{ scaleX: value }} viewport={{ once: true }}
                      transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : index * 0.13, ease: [0.22, 1, 0.36, 1] }} />
                  </div>
                </div>
              ))}</dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
