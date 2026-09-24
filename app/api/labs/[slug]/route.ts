import { NextResponse } from 'next/server'
import { leadRequestSchema, leadResponseSchema, supportRequestSchema, supportResponseSchema, workflowRequestSchema, workflowResponseSchema } from '@/lib/labs/contracts'
import { labService } from '@/lib/labs/service'
import { checkLabRateLimit, HttpError, readBoundedJson } from '@/lib/labs/http'
import { ZodError } from 'zod'
import { LAB_SERVICE_TIMEOUT_MS } from '@/lib/labs/timeouts'

export const maxDuration = 60
const baseHeaders = { 'Cache-Control': 'no-store' }

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!['lead-qualification', 'support-triage', 'automation-visualizer'].includes(slug)) return NextResponse.json({ error: 'Experimento não encontrado.' }, { status: 404, headers: { ...baseHeaders, 'X-Lab-Mode': 'error' } })
  let timeoutSignal: AbortSignal | undefined
  try {
    const limit = await checkLabRateLimit(request)
    if (!limit.allowed) return NextResponse.json({ error: 'Muitas solicitações. Aguarde antes de tentar novamente.' }, { status: 429, headers: { ...baseHeaders, 'X-Lab-Mode': 'error', 'Retry-After': String(limit.retryAfter ?? 60) } })
    const input = await readBoundedJson(request)
    timeoutSignal = AbortSignal.timeout(LAB_SERVICE_TIMEOUT_MS)
    const signal = AbortSignal.any([request.signal, timeoutSignal])
    if (slug === 'lead-qualification') {
      const result = await labService.qualifyLead(leadRequestSchema.parse(input), signal)
      return NextResponse.json(leadResponseSchema.parse(result), { headers: { ...baseHeaders, 'X-Lab-Mode': 'live' } })
    }
    if (slug === 'support-triage') {
      const result = await labService.triageSupport(supportRequestSchema.parse(input), signal)
      return NextResponse.json(supportResponseSchema.parse(result), { headers: { ...baseHeaders, 'X-Lab-Mode': 'live' } })
    }
    const result = await labService.executeWorkflow(workflowRequestSchema.parse(input), signal)
    return NextResponse.json(workflowResponseSchema.parse(result), { headers: { ...baseHeaders, 'X-Lab-Mode': 'live' } })
  } catch (error) {
    if (error instanceof HttpError) return NextResponse.json({ error: error.message }, { status: error.status, headers: { ...baseHeaders, 'X-Lab-Mode': 'error' } })
    if (error instanceof ZodError) return NextResponse.json({ error: 'Verifique os campos enviados.', fields: error.flatten().fieldErrors }, { status: 422, headers: { ...baseHeaders, 'X-Lab-Mode': 'error' } })
    if (request.signal.aborted) return NextResponse.json({ error: 'Execução cancelada. Você pode tentar novamente.' }, { status: 499, headers: { ...baseHeaders, 'X-Lab-Mode': 'error' } })
    if (timeoutSignal?.aborted) return NextResponse.json({ error: 'A execução excedeu o tempo limite no n8n. Tente novamente.' }, { status: 504, headers: { ...baseHeaders, 'X-Lab-Mode': 'error' } })
    
    // Explicit return for generic backend failure
    return NextResponse.json({ error: 'Não foi possível executar o workflow agora. Tente novamente em instantes.' }, { status: 500, headers: { ...baseHeaders, 'X-Lab-Mode': 'error' } })
  }
}
