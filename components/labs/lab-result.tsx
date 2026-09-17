'use client'

import { useState } from 'react'
import { ArrowUpRight, Braces, Check, CircleAlert, Copy } from 'lucide-react'
import type { LabResult as Result } from '@/lib/labs/contracts'

export function LabResult({ result, busy }: { result: Result | null; busy: boolean }) {
  const [json, setJson] = useState(false)
  const [copyMessage, setCopyMessage] = useState('')
  async function copy() {
    if (!result) return
    try { await navigator.clipboard.writeText(JSON.stringify(result, null, 2)); setCopyMessage('Copiado') } catch { setCopyMessage('Não foi possível copiar. Selecione o JSON para copiar manualmente.') }
  }
  const labels: Record<string, string> = { intent: 'Intenção', urgency: 'Urgência', fit: 'Compatibilidade', category: 'Categoria', priority: 'Prioridade', sentiment: 'Sentimento', department: 'Departamento' }
  const isWorkflow = result && 'executionId' in result
  const isSimulatedError = isWorkflow && result.status === 'error'
  return <div className={`lab-result${busy ? ' is-busy' : ''}${result ? ' has-result' : ''}`}>
    <div className="output-header"><span>02 / SAÍDA ESTRUTURADA</span><span>{busy ? 'PROCESSANDO' : result ? 'JSON READY' : 'AGUARDANDO'}</span></div>
    {!result ? <div className="result-empty" role="status" aria-live="polite"><span className="result-visual" aria-hidden="true">{busy ? <span className="processing-signal"><i /><i /><i /></span> : <Braces size={36} strokeWidth={1} />}</span><h3>{busy ? 'Conectando as etapas…' : 'Contexto entra. Clareza sai.'}</h3><p>{busy ? 'Acompanhe o processamento no fluxo acima.' : 'Execute o experimento para inspecionar o resultado estruturado.'}</p><span className="result-empty-line" /></div> : <div className="result-content"><div className="result-toolbar"><span className={isSimulatedError ? 'result-state error-state' : 'result-state'}>{isSimulatedError ? <CircleAlert size={14} aria-hidden="true" /> : <Check size={14} aria-hidden="true" />}{isSimulatedError ? 'Falha simulada' : 'Execução concluída'}</span><div><button className="text-button" onClick={() => setJson(!json)} aria-expanded={json} aria-controls="json-result">{isWorkflow ? (json ? 'Ocultar JSON' : 'Ver JSON') : (json ? 'Ver resumo' : 'Ver JSON')}</button><button className="icon-button" onClick={copy} aria-label="Copiar resultado JSON"><Copy size={14} aria-hidden="true" /></button></div></div><span className="sr-only" role="status">{copyMessage}</span>{isWorkflow ? (json ? <pre id="json-result" className="json-output" tabIndex={0} aria-label="Resultado JSON">{JSON.stringify(result, null, 2)}</pre> : null) : (json ? <pre id="json-result" className="json-output" tabIndex={0} aria-label="Resultado JSON">{JSON.stringify(result, null, 2)}</pre> : <><div id="json-result" className="result-main">{'score' in result ? <><div className="score-value">{result.score}<span>/100</span></div><div><span className="result-label">PONTUAÇÃO</span><p>{result.fit}</p></div></> : <><div className="priority-value">{result.priority}</div><div><span className="result-label">PRIORIDADE</span><p>{result.department}</p></div></>}</div><dl className="result-details">{Object.entries(result).filter(([key]) => key in labels).map(([key, value]) => <div key={key}><dt>{labels[key]}</dt><dd>{String(value)}</dd></div>)}</dl><div className="result-summary"><span className="result-label">RESUMO</span><p>{result.summary}</p></div><div className="recommended-action"><ArrowUpRight size={17} aria-hidden="true" /><div><span className="result-label">PRÓXIMA AÇÃO RECOMENDADA</span><p>{result.recommendedAction}</p></div></div></>)}</div>}
  </div>
}
