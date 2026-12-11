import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const experiments = [
  {
    id: 'inference',
    label: 'Run a model',
    tool: 'Hugging Face Inference',
    title: 'Try a model on sample inputs.',
    description: 'I use Hugging Face Inference to run models on sample inputs and inspect their outputs before deciding whether to use them in a project.',
    steps: ['Choose a model', 'Run sample inputs', 'Inspect the output'],
  },
  {
    id: 'spaces',
    label: 'Try a demo',
    tool: 'Hugging Face Spaces',
    title: 'See how a model behaves in a demo.',
    description: 'I use Spaces to try model demos in the browser. I can change the inputs, look at the outputs, and see how the interaction feels before building a prototype of my own.',
    steps: ['Open a Space', 'Experiment with inputs', 'Review the demo'],
  },
  {
    id: 'openrouter',
    label: 'Test a prototype',
    tool: 'OpenRouter',
    title: 'Try different models in the same prototype.',
    description: 'I use OpenRouter to test models with the same prompts and try them in simple chatbots and agents. Keeping the task fixed makes it easier to compare how the responses change.',
    steps: ['Keep the task fixed', 'Switch the model', 'Compare responses'],
  },
]

export function AILab() {
  const [selected, setSelected] = useState(0)
  const reduced = useReducedMotion()
  const experiment = experiments[selected]

  return (
    <section className="section ai-lab" id="ai-lab" tabIndex={-1} aria-labelledby="lab-title">
      <div className="section-heading">
        <h2 id="lab-title">AI Lab<span>.</span></h2>
        <p>How I try models and test ideas for chatbots and agents.</p>
      </div>
      <div className="lab-workbench">
        <div className="lab-options" role="group" aria-label="Explore AI workflows">
          {experiments.map(({ id, label, tool }, index) => (
            <button key={id} type="button" aria-controls="lab-workflow" aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <span><strong>{label}</strong><small>{tool}</small></span>
              <span className="lab-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
        <div id="lab-workflow" aria-live="polite" className="lab-stage">
          <motion.div key={experiment.id}
            initial={reduced ? false : { opacity: 0, y: 9 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.28 }}>
            <p className="mono lab-tool">{experiment.tool}</p>
            <h3>{experiment.title}</h3>
            <p className="lab-description">{experiment.description}</p>
            <ol className="lab-steps">
              {experiment.steps.map((step, index) => (
                <motion.li key={step}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduced ? 0 : 0.28, delay: reduced ? 0 : 0.07 * (index + 1) }}>
                  <span className="lab-step-dot" aria-hidden="true" />{step}
                </motion.li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
