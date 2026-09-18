'use client'

import { useState } from 'react'
import { ArrowRight, Braces, Check, CircleAlert, Database, LoaderCircle, Play, ShieldCheck, Sparkles, Workflow } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { getLabCopy } from '@/lib/lab-copy'
import type { LabSlug } from '@/lib/site-content'
import { cn } from '@/lib/utils'
import { LocalizedLabForm } from './localized-lab-form'
import { LocalizedLabResult } from './localized-lab-result'
import { useLocalizedLabExecution } from './use-localized-lab-execution'

const nodeIcons = [Braces, ShieldCheck, Workflow, Sparkles, Database, ArrowRight]
function fill(template: string, values: Record<string, string | number>) { return Object.entries(values).reduce((text, [key, value]) => text.replace(`{${key}}`, String(value)), template) }

export function LocalizedLabWorkspace({ slug, steps, locale }: { slug: LabSlug; steps: string[]; locale: Locale }) {
  const copy = getLabCopy(locale).workspace
  const { result, busy, error, stage, elapsed, run, cancel } = useLocalizedLabExecution(slug, steps.length, locale)
  const workflow = slug === 'automation-visualizer'
  const [simulateError, setSimulateError] = useState(false)
  const [description, setDescription] = useState('')
  const [touched, setTouched] = useState(false)
  const isDescriptionEmpty = description.trim().length === 0
  const failedStep = result && 'failedStep' in result ? result.failedStep : null
  const dynamicSteps = workflow && result && 'steps' in result && result.steps ? result.steps.map(step => step.title) : steps
  const totalSteps = dynamicSteps.length
  const status = busy ? fill(copy.runStatus, { current: Math.min(stage + 1, totalSteps), total: totalSteps, step: dynamicSteps[Math.max(0, stage)] }) : result ? failedStep ? fill(copy.failedStatus, { step: failedStep }) : copy.completeStatus : copy.waitingStatus
  const contract = slug === 'lead-qualification' ? { name: `string (${copy.optional})`, company: `string (${copy.optional})`, businessType: `string (${copy.optional})`, message: 'string (15-2000 characters)', budget: `under-2k | 2k-5k | 5k-15k | over-15k | undefined (${copy.optional})`, urgency: `low | medium | high (${copy.optional})` } : slug === 'support-triage' ? { message: 'string (15-2000 characters)' } : { description: `string (${copy.optional})`, simulateError: false }
  return <div className={cn('lab-workspace', busy && 'is-running', result && 'has-result', error && 'has-error')} aria-busy={busy}>
    <div className="workspace-meta"><span><span className="status-dot" />{busy ? copy.running : result ? failedStep ? copy.failed : copy.complete : copy.ready}</span><span>{(elapsed / 1000).toFixed(2)}s <span className="execution-time-note">/ {copy.time}</span></span></div>
    <ol className={cn('pipeline', workflow && 'pipeline-workflow')} aria-label={copy.stages}>{dynamicSteps.map((step, index) => { const Icon = nodeIcons[index] ?? Braces; const failed = failedStep === step || (failedStep && index > dynamicSteps.indexOf(failedStep)); const isErrorNode = failedStep === step; const done = !failed && stage > index; const active = busy && stage === index; return <li key={step} className={cn('pipeline-step', done && 'step-done', active && 'step-active', isErrorNode && 'step-error')} aria-current={active ? 'step' : undefined}>{workflow ? <span className="workflow-node-icon">{isErrorNode ? <CircleAlert size={22} /> : done ? <Check size={22} /> : <Icon size={22} strokeWidth={1.5} />}</span> : <span className="step-indicator">{done ? <Check size={11} /> : index + 1}</span>}<span>{step}</span>{workflow && <small>{isErrorNode ? copy.failure : done ? copy.done : active ? copy.active : copy.waiting}</small>}</li> })}</ol>
    <p className="sr-only" role="status">{status}</p>
    {error && <div className="lab-error" role="alert"><CircleAlert size={16} />{error}</div>}
    {workflow ? <><div className="workflow-controls"><label><input type="checkbox" checked={simulateError} onChange={event => setSimulateError(event.target.checked)} disabled={busy} />{copy.simulate}</label><div><button className={cn('action action-primary', isDescriptionEmpty && 'action-disabled')} disabled={busy || isDescriptionEmpty} onClick={() => run({ simulateError, description: description.trim() })}>{busy ? <LoaderCircle className="spin" size={14} /> : <Play size={13} />}{busy ? copy.active : copy.runWorkflow}</button>{busy && <button className="text-button" onClick={cancel}>{copy.cancel}</button>}</div></div><div className="workspace-columns workflow-columns"><div className="workflow-input"><span className="result-label">{copy.event}</span><h2><label htmlFor="workflow-description">{copy.describe}</label></h2><p id="workflow-description-help">{copy.help}</p><textarea id="workflow-description" className="lab-textarea" aria-describedby={touched && isDescriptionEmpty ? 'workflow-description-help workflow-description-error' : 'workflow-description-help'} aria-invalid={touched && isDescriptionEmpty} placeholder={copy.placeholder} value={description} onChange={event => setDescription(event.target.value)} onBlur={() => setTouched(true)} disabled={busy} rows={3} />{touched && isDescriptionEmpty && <p id="workflow-description-error" className="field-error">{copy.required}</p>}<pre className="json-output">{JSON.stringify({ description: description.trim(), simulateError }, null, 2)}</pre><span className="technical-note">{copy.technical}</span></div><LocalizedLabResult result={result} busy={busy} locale={locale} /></div></> : <div className="workspace-columns"><LocalizedLabForm type={slug === 'lead-qualification' ? 'lead' : 'support'} busy={busy} onRun={run} onCancel={cancel} locale={locale} /><LocalizedLabResult result={result} busy={busy} locale={locale} /></div>}
    <details className="api-contract"><summary>{copy.inspect} <Braces size={14} /></summary><div><code>POST /api/labs/{slug}</code><p>{copy.contract}</p><pre className="json-output">{JSON.stringify(contract, null, 2)}</pre><p>{copy.responses}</p><p>{copy.route}</p></div></details>
  </div>
}
