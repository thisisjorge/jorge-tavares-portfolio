import 'server-only'
import { HttpError } from './http'
import type { LeadRequest, LeadResponse, SupportRequest, SupportResponse, WorkflowRequest, WorkflowResponse } from './contracts'

export interface LabService {
  qualifyLead(input: LeadRequest, signal: AbortSignal): Promise<LeadResponse>
  triageSupport(input: SupportRequest, signal: AbortSignal): Promise<SupportResponse>
  executeWorkflow(input: WorkflowRequest, signal: AbortSignal): Promise<WorkflowResponse>
}

function normalize(text: string) { return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase() }

const mockService: LabService = {
  async qualifyLead(input, signal) {
    signal.throwIfAborted()
    const text = normalize(input.message)
    const automation = /automa|integr|crm|workflow|processo|api|webhook/.test(text)
    const ai = /inteligencia|\bia\b|\bai\b|classific|agente/.test(text)
    const web = /site|web|landing|interface|aplicativo|plataforma/.test(text)
    const fit = automation || ai || web
    const budgetPoints = { 'under-2k': 3, '2k-5k': 10, '5k-15k': 18, 'over-15k': 23, undefined: 0, '': 0 }
    const score = Math.min(98, 25 + (fit ? 30 : 0) + (input.message.length > 100 ? 10 : 0) + (input.company ? 5 : 0) + (input.budget ? budgetPoints[input.budget] : 0) + (input.urgency === 'high' ? 5 : 0))
    const intent = automation ? 'Automação e integração de processos' : ai ? 'Aplicação de inteligência artificial' : web ? 'Desenvolvimento de produto web' : 'Exploração de uma necessidade'
    const urgency = input.urgency === 'high' ? 'Alta' : input.urgency === 'low' ? 'Baixa' : input.urgency === 'medium' ? 'Média' : /urgente|imediat|esta semana/.test(text) ? 'Alta' : 'A confirmar'
    return { score, intent, urgency, fit: score >= 75 ? 'Alta compatibilidade' : fit ? 'Compatível, requer contexto' : 'A avaliar', summary: `${input.company ? `A empresa ${input.company}` : 'O contato'} descreve uma necessidade de ${intent.toLowerCase()}. ${input.budget && input.budget !== 'undefined' ? 'Há uma faixa de investimento indicada.' : 'O investimento ainda precisa ser definido.'} Prazo: ${urgency.toLowerCase()}.`, recommendedAction: score >= 75 ? 'Agendar uma conversa técnica para mapear ferramentas, escopo e critérios de sucesso.' : fit ? 'Solicitar detalhes sobre o processo atual, as ferramentas utilizadas e o resultado esperado.' : 'Entender o problema e confirmar se uma solução digital faz sentido antes de propor um projeto.' }
  },
  async triageSupport(input, signal) {
    signal.throwIfAborted()
    const text = normalize(input.message)
    const outage = /fora do ar|indisponivel|nao consigo acessar|nao funciona|parou|erro 500|urgente/.test(text)
    const billing = /cobranca|fatura|pagamento|reembolso|cobrado|cartao/.test(text)
    const account = /senha|login|acesso|conta|autenticacao/.test(text)
    const frustrated = /absurdo|frustr|irrit|insatisfeit|pessimo|novamente|de novo/.test(text)
    const category = billing ? 'Faturamento' : account ? 'Acesso e conta' : outage ? 'Incidente técnico' : 'Dúvida sobre o produto'
    return { category, priority: outage ? 'Alta' : billing || account ? 'Média' : 'Baixa', sentiment: frustrated ? 'Frustração' : /obrigad|excelente|gostei/.test(text) ? 'Positivo' : 'Neutro', summary: `Solicitação sobre ${category.toLowerCase()}: ${input.message.slice(0, 180)}${input.message.length > 180 ? '…' : ''}`, department: billing ? 'Financeiro' : account || outage ? 'Suporte técnico' : 'Atendimento', recommendedAction: outage ? 'Verificar o incidente, confirmar o impacto e retornar ao cliente com a próxima atualização.' : billing ? 'Conferir o histórico de cobrança e solicitar a referência da transação por um canal seguro.' : account ? 'Confirmar a identidade por um canal seguro e orientar a recuperação de acesso.' : 'Esclarecer a dúvida e encaminhar a documentação mais relevante.' }
  },
  async executeWorkflow(input, signal) {
    signal.throwIfAborted()
    const steps = ['Webhook', 'Validate', 'Transform', 'AI', 'Database', 'Response']
    return { executionId: crypto.randomUUID(), mode: 'mock', status: input.simulateError ? 'error' : 'success', completedSteps: input.simulateError ? steps.slice(0, 3) : steps, failedStep: input.simulateError ? 'AI' : null, output: { received: true, validated: true, transformed: true, classification: input.simulateError ? null : 'solicitacao_de_integracao', persisted: false, message: input.simulateError ? 'Falha simulada na etapa AI. As etapas seguintes não foram executadas. Desative a simulação de falha para tentar novamente.' : 'Fluxo simulado concluído. Nenhum serviço externo foi chamado e nenhum dado foi persistido.' }, steps: steps.map((s, i) => ({ id: `s${i}`, type: 'default', title: s, description: 'Mock step' })) }
  },
}

const liveService: LabService = {
  ...mockService,
  async qualifyLead(input, signal) {
    const rawWebhookUrl = process.env.N8N_LEAD_QUALIFICATION_WEBHOOK_URL || 'https://n8n.jorgetavares.dev/webhook/portfolio-lead-qualification-v2'
    const secret = process.env.N8N_LAB_SECRET

    if (!rawWebhookUrl || !secret) {
      throw new Error('A integração LIVE não está configurada no servidor (N8N env vars ausentes).')
    }

    const webhookUrl = rawWebhookUrl.trim()
    
    let parsedUrl: URL
    try {
      parsedUrl = new URL(webhookUrl)
    } catch (e) {
      throw new Error('A URL de webhook configurada é inválida.')
    }

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-lab-secret': secret,
        },
        body: JSON.stringify({
          ...input,
          request_id: crypto.randomUUID(),
          timestamp: new Date().toISOString()
        }),
        signal
      })

      if (!response.ok) {
        throw new Error(`O webhook n8n retornou erro: ${response.status}`)
      }

      return response.json()
    } catch (error) {
      console.error('[Diagnóstico Seguro] Falha no n8n:', {
        webhookOrigin: parsedUrl.origin,
        webhookPathname: parsedUrl.pathname,
        webhookLength: webhookUrl.length,
        status: error instanceof Error ? error.message : String(error)
      })
      throw error
    }
  },
  async triageSupport(input, signal) {
    const rawWebhookUrl = process.env.N8N_SUPPORT_TRIAGE_WEBHOOK_URL || 'https://n8n.jorgetavares.dev/webhook/portfolio-support-triage-v2'
    const secret = process.env.N8N_LAB_SECRET

    if (!rawWebhookUrl || !secret) {
      throw new Error('A integração LIVE não está configurada no servidor (N8N env vars ausentes).')
    }

    const webhookUrl = rawWebhookUrl.trim()
    
    let parsedUrl: URL
    try {
      parsedUrl = new URL(webhookUrl)
    } catch (e) {
      throw new Error('A URL de webhook configurada é inválida.')
    }

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-lab-secret': secret,
        },
        body: JSON.stringify({
          ...input,
          request_id: crypto.randomUUID(),
          timestamp: new Date().toISOString()
        }),
        signal
      })

      if (!response.ok) {
        throw new Error(`O webhook n8n retornou erro: ${response.status}`)
      }

      return response.json()
    } catch (error) {
      console.error('[Diagnóstico Seguro] Falha no n8n:', {
        webhookOrigin: parsedUrl.origin,
        webhookPathname: parsedUrl.pathname,
        webhookLength: webhookUrl.length,
        status: error instanceof Error ? error.message : String(error)
      })
      throw error
    }
  },
  async executeWorkflow(input, signal) {
    const rawWebhookUrl = process.env.N8N_AUTOMATION_VISUALIZER_WEBHOOK_URL || 'https://n8n.jorgetavares.dev/webhook/portfolio-automation-visualizer-v2'
    const secret = process.env.N8N_LAB_SECRET

    if (!rawWebhookUrl || !secret) {
      throw new Error('A integração LIVE não está configurada no servidor (N8N env vars ausentes).')
    }

    const webhookUrl = rawWebhookUrl.trim()
    
    let parsedUrl: URL
    try {
      parsedUrl = new URL(webhookUrl)
    } catch (e) {
      throw new Error('A URL de webhook configurada é inválida.')
    }

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-lab-secret': secret,
        },
        body: JSON.stringify({
          ...input,
          request_id: crypto.randomUUID(),
          timestamp: new Date().toISOString()
        }),
        signal
      })

      if (!response.ok) {
        if (response.status === 400) throw new HttpError(400, 'Informe uma descrição do fluxo.')
        throw new Error(`O webhook n8n retornou erro: ${response.status}`)
      }

      return response.json()
    } catch (error) {
      console.error('[Diagnóstico Seguro] Falha no n8n:', {
        webhookOrigin: parsedUrl.origin,
        webhookPathname: parsedUrl.pathname,
        webhookLength: webhookUrl.length,
        status: error instanceof Error ? error.message : String(error)
      })
      throw error
    }
  }
}

// A futura implementação n8n deve cumprir esta interface e manter credenciais no servidor.
export const labService: LabService = liveService
