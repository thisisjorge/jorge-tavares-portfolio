import type { LabSlug } from '@/lib/site-config'
import { leadResponseSchema, supportResponseSchema, workflowResponseSchema, type LabResult } from './contracts'

export async function executeLab(slug: LabSlug, payload: unknown, signal: AbortSignal): Promise<LabResult> {
  const response = await fetch(`/api/labs/${slug}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal, cache: 'no-store' })
  const data = await response.json()
  if (!response.ok) throw new Error(typeof data.error === 'string' ? data.error : 'Falha ao processar a solicitação.')
  const schema = slug === 'lead-qualification' ? leadResponseSchema : slug === 'support-triage' ? supportResponseSchema : workflowResponseSchema
  const parsed = schema.safeParse(data)
  if (!parsed.success) throw new Error('O serviço retornou uma resposta inesperada. Tente novamente.')
  return parsed.data
}
