'use client'

import { ArrowRight, Braces, Check, CircleAlert, Database, LoaderCircle, Play, ShieldCheck, Sparkles, Workflow } from 'lucide-react'
import type { LabSlug } from '@/lib/site-config'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { LabForm } from './lab-form'
import { LabResult } from './lab-result'
import { useLabExecution } from './use-lab-execution'

const nodeIcons = [Braces, ShieldCheck, Workflow, Sparkles, Database, ArrowRight]

export function LabWorkspace({ slug, steps }: { slug: LabSlug; steps: string[] }) {
  const { result, busy, error, stage, elapsed, run, cancel } = useLabExecution(slug, steps.length)
  const workflow = slug === 'automation-visualizer'
  const [simulateError, setSimulateError] = useState(false)
  const [description, setDescription] = useState('')
  const [touched, setTouched] = useState(false)
  const isDescriptionEmpty = description.trim().length === 0
  const failedStep = result && 'failedStep' in result ? result.failedStep : null
  const dynamicSteps = workflow && result && 'steps' in result && result.steps ? result.steps.map(s => s.title) : steps
  const totalSteps = dynamicSteps.length
  return <div className={cn('lab-workspace', busy && 'is-running', result && 'has-result', error && 'has-error')} aria-busy={busy}><div className="workspace-meta"><span><span className="status-dot" />{busy ? 'EXECUTANDO' : result ? failedStep ? 'FALHA SIMULADA' : 'EXECUÇÃO CONCLUÍDA' : 'PRONTO PARA EXECUTAR'}</span><span>{(elapsed / 1000).toFixed(2)}s <span className="execution-time-note">/ TEMPO DE EXECUÇÃO</span></span></div><ol className={cn('pipeline', workflow && 'pipeline-workflow')} aria-label="Etapas do fluxo">{dynamicSteps.map((step, index) => {
    const Icon = nodeIcons[index] ?? Braces
    const failed = failedStep === step || (failedStep && index > dynamicSteps.indexOf(failedStep))
    const isErrorNode = failedStep === step
    const done = !failed && stage > index
    const active = busy && stage === index
    return <li key={step} className={cn('pipeline-step', done && 'step-done', active && 'step-active', isErrorNode && 'step-error')} aria-current={active ? 'step' : undefined}>{workflow ? <span className="workflow-node-icon">{isErrorNode ? <CircleAlert size={22} /> : done ? <Check size={22} /> : <Icon size={22} strokeWidth={1.5} />}</span> : <span className="step-indicator">{done ? <Check size={11} /> : index + 1}</span>}<span>{step}</span>{workflow && <small>{isErrorNode ? 'Falha' : done ? 'Concluído' : active ? 'Executando' : 'Aguardando'}</small>}</li>
  })}</ol><p className="sr-only" role="status">{busy ? `Executando etapa ${Math.min(stage + 1, totalSteps)} de ${totalSteps}: ${dynamicSteps[Math.max(0, stage)]}` : result ? failedStep ? `Falha simulada na etapa ${failedStep}` : 'Execução concluída. Resultado disponível.' : 'Aguardando execução.'}</p>
    {error && <div className="lab-error" role="alert"><CircleAlert size={16} />{error}</div>}
    {workflow ? <><div className="workflow-controls"><label><input type="checkbox" checked={simulateError} onChange={event => setSimulateError(event.target.checked)} disabled={busy} />Simular falha na etapa AI</label><div><button className={cn("action action-primary", isDescriptionEmpty && "action-disabled")} disabled={busy || isDescriptionEmpty} onClick={() => run({ simulateError, description: description.trim() })}>{busy ? <LoaderCircle className="spin" size={14} /> : <Play size={13} />}{busy ? 'Executando' : 'Executar workflow'}</button>{busy && <button className="text-button" onClick={cancel}>Cancelar</button>}</div></div><div className="workspace-columns workflow-columns"><div className="workflow-input"><span className="result-label">01 / Evento de entrada</span><h2><label htmlFor="workflow-description">Descreva a automação.</label></h2><p id="workflow-description-help">O fluxo sequencial é gerado pela IA com base no seu pedido.</p><textarea id="workflow-description" className="lab-textarea" aria-describedby={touched && isDescriptionEmpty ? 'workflow-description-help workflow-description-error' : 'workflow-description-help'} aria-invalid={touched && isDescriptionEmpty} placeholder="Descreva um fluxo. Ex: Quando um lead for criado, notifique no slack e salve no banco." value={description} onChange={e => setDescription(e.target.value)} onBlur={() => setTouched(true)} disabled={busy} rows={3} />{touched && isDescriptionEmpty && <p id="workflow-description-error" className="field-error">Descreva uma automação antes de executar.</p>}<pre className="json-output">{JSON.stringify({ description: description.trim(), simulateError }, null, 2)}</pre><span className="technical-note">O fluxo é gerado pela IA e os dados não são persistidos neste experimento.</span></div><LabResult result={result} busy={busy} /></div></> : <div className="workspace-columns"><LabForm type={slug === 'lead-qualification' ? 'lead' : 'support'} busy={busy} onRun={run} onCancel={cancel} /><LabResult result={result} busy={busy} /></div>}
    <details className="api-contract"><summary>Inspecionar contrato da API <Braces size={14} /></summary><div><code>POST /api/labs/{slug}</code><p>Content-Type: application/json · Validação no servidor · Limite de 2.000 caracteres por mensagem · Timeout de 60s para o serviço · Resposta não armazenada em cache.</p><pre className="json-output">{JSON.stringify(slug === 'lead-qualification' ? { name: 'string (opcional)', company: 'string (opcional)', businessType: 'string (opcional)', message: 'string (15–2000 caracteres)', budget: 'under-2k | 2k-5k | 5k-15k | over-15k | undefined (opcional)', urgency: 'low | medium | high (opcional)' } : slug === 'support-triage' ? { message: 'string (15–2000 caracteres)' } : { description: 'string (opcional)', simulateError: false }, null, 2)}</pre><p>Respostas: 200 (resultado), 400 (JSON inválido), 413 (corpo muito grande), 415 (tipo inválido), 422 (validação), 429 (gancho para limitação futura), 500 (erro interno), 504 (timeout).</p><p>Browser → rota Vercel → n8n webhook. A interface do serviço permite conectar n8n no servidor, sem expor chaves públicas.</p></div></details>
  </div>
}
