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
  const [simulateError, setSimulateError] = useState(false)
  const workflow = slug === 'automation-visualizer'
  const failedStep = result && 'failedStep' in result ? result.failedStep : null
  return <div className="lab-workspace"><div className="workspace-meta"><span><span className="status-dot" />{busy ? 'EXECUTANDO' : result ? failedStep ? 'FALHA SIMULADA' : 'EXECUÇÃO CONCLUÍDA' : 'PRONTO PARA EXECUTAR'}</span><span>{(elapsed / 1000).toFixed(2)}s <span className="execution-time-note">/ TEMPO DA DEMO</span></span></div><ol className={cn('pipeline', workflow && 'pipeline-workflow')} aria-label="Etapas do fluxo">{steps.map((step, index) => {
    const Icon = nodeIcons[index] ?? Braces
    const failed = failedStep === step
    const done = !failed && stage > index
    const active = busy && stage === index
    return <li key={step} className={cn('pipeline-step', done && 'step-done', active && 'step-active', failed && 'step-error')} aria-current={active ? 'step' : undefined}>{workflow ? <span className="workflow-node-icon">{failed ? <CircleAlert size={22} /> : done ? <Check size={22} /> : <Icon size={22} strokeWidth={1.5} />}</span> : <span className="step-indicator">{done ? <Check size={11} /> : index + 1}</span>}<span>{step}</span>{workflow && <small>{failed ? 'Falha simulada' : done ? 'Concluído' : active ? 'Executando' : 'Aguardando'}</small>}</li>
  })}</ol><p className="sr-only" role="status">{busy ? `Executando etapa ${Math.min(stage + 1, steps.length)} de ${steps.length}: ${steps[Math.max(0, stage)]}` : result ? failedStep ? `Falha simulada na etapa ${failedStep}` : 'Execução concluída. Resultado disponível.' : 'Aguardando execução.'}</p>
    {error && <div className="lab-error" role="alert"><CircleAlert size={16} />{error}</div>}
    {workflow ? <><div className="workflow-controls"><label><input type="checkbox" checked={simulateError} onChange={event => setSimulateError(event.target.checked)} disabled={busy} />Simular falha na etapa AI</label><div>{busy && <button className="text-button" onClick={cancel}>Cancelar</button>}<button className="action action-primary" disabled={busy} onClick={() => run({ simulateError })}>{busy ? <LoaderCircle className="spin" size={14} /> : <Play size={13} />}{busy ? 'Executando' : 'Executar workflow'}</button></div></div><div className="workspace-columns workflow-columns"><div className="workflow-input"><span className="result-label">01 / EVENTO DE ENTRADA</span><h2>Um evento. Seis etapas.</h2><p>A simulação percorre um fluxo sequencial. Cada etapa recebe a saída da anterior. Em caso de falha, as próximas etapas não são executadas.</p><pre className="json-output">{JSON.stringify({ simulateError }, null, 2)}</pre><span className="technical-note">A ETAPA DATABASE NÃO GRAVA DADOS NESTA DEMO.</span></div><LabResult result={result} busy={busy} /></div></> : <div className="workspace-columns"><LabForm type={slug === 'lead-qualification' ? 'lead' : 'support'} busy={busy} onRun={run} onCancel={cancel} /><LabResult result={result} busy={busy} /></div>}
    <details className="api-contract"><summary>Inspecionar contrato da API <Braces size={14} /></summary><div><code>POST /api/labs/{slug}</code><p>Content-Type: application/json · Validação no servidor · Limite de 2.000 caracteres por mensagem · Timeout de 8s para o serviço · Resposta não armazenada em cache.</p><pre className="json-output">{JSON.stringify(slug === 'lead-qualification' ? { name: 'string (opcional)', company: 'string (opcional)', businessType: 'string (opcional)', message: 'string (15–2000 caracteres)', budget: 'under-2k | 2k-5k | 5k-15k | over-15k | undefined (opcional)', urgency: 'low | medium | high (opcional)' } : slug === 'support-triage' ? { message: 'string (15–2000 caracteres)' } : { simulateError: false }, null, 2)}</pre><p>Respostas: 200 (resultado), 400 (JSON inválido), 413 (corpo muito grande), 415 (tipo inválido), 422 (validação), 429 (gancho para limitação futura), 500 (erro interno), 504 (timeout).</p><p>Browser → rota Vercel → serviço mock. A interface do serviço permite conectar n8n no servidor, sem alterar o formulário.</p></div></details>
  </div>
}
