'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Braces, Check, Database, Globe2, Play, Workflow, Sparkles } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { getContent } from '@/lib/site-content'
import { cn } from '@/lib/utils'

const icons = [Globe2, Braces, Workflow, Sparkles, Database]
const details = ['Next.js', 'REST / JSON', 'Workflows', 'AI / Context', 'PostgreSQL']

export function SystemDiagram({ locale }: { locale: Locale }) {
  const copy = getContent(locale).system
  const nodes = copy.nodeTitles.map((title, index) => ({ title, detail: details[index], icon: icons[index], description: copy.descriptions[index] }))
  const [selected, setSelected] = useState(2)
  const [step, setStep] = useState(-1)
  const [running, setRunning] = useState(false)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  useEffect(() => () => { if (timer.current) clearInterval(timer.current) }, [])
  function run() {
    if (running) return
    setRunning(true); setStep(0); setSelected(0)
    let current = 0
    timer.current = setInterval(() => { current++; if (current > 4) { if (timer.current) clearInterval(timer.current); setRunning(false); setStep(5); return } setStep(current); setSelected(current) }, 600)
  }
  return <div className="system-illustration">
    <div className="diagram-caption"><span>{copy.caption}</span><span className="diagram-version">SYS.01</span></div>
    <div className="diagram-canvas">
      <svg className="diagram-lines" viewBox="0 0 460 340" fill="none" aria-hidden="true"><path d="M116 67H299Q319 67 319 87V105M319 147V167Q319 187 299 187H163M116 213V239Q116 259 136 259H299M343 283V304H116V67" stroke="currentColor" strokeWidth="1"/><path className={cn('signal-path', running && 'is-running')} d="M116 67H299Q319 67 319 87V126V167Q319 187 299 187H136Q116 187 116 207V239Q116 259 136 259H343" stroke="currentColor" strokeWidth="1.5"/></svg>
      {nodes.map((node, index) => <button key={node.title} onClick={() => setSelected(index)} className={cn('system-node', `system-node-${index}`, selected === index && 'is-selected', step > index && 'is-complete', running && step === index && 'is-active')} aria-pressed={selected === index}><span className="system-node-icon"><node.icon size={19} strokeWidth={1.5} /></span><span className="node-text"><strong>{node.title}</strong><small>{node.detail}</small></span><span className="node-pin">{step > index ? <Check size={11} /> : <i />}</span></button>)}
      {copy.connections.map((label, index) => <span key={label} className={`connection-label connection-label-${index + 1}`}>{label}</span>)}
    </div>
    <div className="diagram-bottom"><p aria-live="polite">{step === 5 ? copy.complete : nodes[selected].description}</p><button onClick={run} disabled={running} className="diagram-run" aria-label={copy.runLabel}>{running ? <span className="status-dot" /> : step === 5 ? <ArrowRight size={14} /> : <Play size={12} />}<span>{running ? copy.running : copy.run}</span></button></div>
  </div>
}
