'use client'

import { useState } from 'react'
import { ArrowUpRight, Braces, Check, CircleAlert, Copy } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { getLabCopy } from '@/lib/lab-copy'
import type { LabResult as Result } from '@/lib/labs/contracts'

export function LocalizedLabResult({ result, busy, locale }: { result: Result | null; busy: boolean; locale: Locale }) {
  const copy = getLabCopy(locale).result
  const [json, setJson] = useState(false)
  const [copyMessage, setCopyMessage] = useState('')
  async function copyResult() { if (!result) return; try { await navigator.clipboard.writeText(JSON.stringify(result, null, 2)); setCopyMessage(copy.copied) } catch { setCopyMessage(copy.copyError) } }
  const labels = copy.labels as Record<string, string>
  const isWorkflow = result && 'executionId' in result
  const isSimulatedError = isWorkflow && result.status === 'error'
  return <div className={`lab-result${busy ? ' is-busy' : ''}${result ? ' has-result' : ''}`}>
    <div className="output-header"><span>{copy.output}</span><span>{busy ? copy.processing : result ? copy.ready : copy.waiting}</span></div>
    {!result ? <div className="result-empty" role="status" aria-live="polite"><span className="result-visual" aria-hidden="true">{busy ? <span className="processing-signal"><i /><i /><i /></span> : <Braces size={36} strokeWidth={1} />}</span><h3>{busy ? copy.connecting : copy.emptyTitle}</h3><p>{busy ? copy.follow : copy.empty}</p><span className="result-empty-line" /></div> : <div className="result-content"><div className="result-toolbar"><span className={isSimulatedError ? 'result-state error-state' : 'result-state'}>{isSimulatedError ? <CircleAlert size={14} aria-hidden="true" /> : <Check size={14} aria-hidden="true" />}{isSimulatedError ? copy.simulated : copy.complete}</span><div><button className="text-button" onClick={() => setJson(!json)} aria-expanded={json} aria-controls="json-result">{isWorkflow ? (json ? copy.hideJson : copy.showJson) : (json ? copy.summaryView : copy.showJson)}</button><button className="icon-button" onClick={copyResult} aria-label={copy.copy}><Copy size={14} aria-hidden="true" /></button></div></div><span className="sr-only" role="status">{copyMessage}</span>{isWorkflow ? (json ? <pre id="json-result" className="json-output" tabIndex={0} aria-label={copy.json}>{JSON.stringify(result, null, 2)}</pre> : null) : (json ? <pre id="json-result" className="json-output" tabIndex={0} aria-label={copy.json}>{JSON.stringify(result, null, 2)}</pre> : <><div id="json-result" className="result-main">{'score' in result ? <><div className="score-value">{result.score}<span>/100</span></div><div><span className="result-label">{copy.score}</span><p>{result.fit}</p></div></> : <><div className="priority-value">{result.priority}</div><div><span className="result-label">{copy.priority}</span><p>{result.department}</p></div></>}</div><dl className="result-details">{Object.entries(result).filter(([key]) => key in labels).map(([key, value]) => <div key={key}><dt>{labels[key]}</dt><dd>{String(value)}</dd></div>)}</dl><div className="result-summary"><span className="result-label">{copy.summary}</span><p>{result.summary}</p></div><div className="recommended-action"><ArrowUpRight size={17} aria-hidden="true" /><div><span className="result-label">{copy.next}</span><p>{result.recommendedAction}</p></div></div></>)}</div>}
  </div>
}
