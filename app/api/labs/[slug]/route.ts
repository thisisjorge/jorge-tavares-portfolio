import { NextResponse } from 'next/server'
import { leadRequestSchema, leadResponseSchema, supportRequestSchema, supportResponseSchema, workflowRequestSchema, workflowResponseSchema } from '@/lib/labs/contracts'
import { labService } from '@/lib/labs/service'
import { checkLabRateLimit, HttpError, readBoundedJson } from '@/lib/labs/http'
import { ZodError } from 'zod'

export const maxDuration = 15
const baseHeaders = { 'Cache-Control': 'no-store' }

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!['lead-qualification', 'support-triage', 'automation-visualizer'].includes(slug)) return NextResponse.json({ error: 'Experimento não encontrado.' }, { status: 404, headers: { ...baseHeaders, 'X-Lab-Mode': 'error' } })
  try {
    const limit = await checkLabRateLimit(request)
    if (!limit.allowed) return NextResponse.json({ error: 'Muitas solicitações. Aguarde antes de tentar novamente.' }, { status: 429, headers: { ...baseHeaders, 'X-Lab-Mode': 'error', 'Retry-After': String(limit.retryAfter ?? 60) } })
    const input = await readBoundedJson(request)
    const signal = AbortSignal.any([request.signal, AbortSignal.timeout(8_000)])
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
    if (error instanceof Error && ['TimeoutError', 'AbortError'].includes(error.name)) return NextResponse.json({ error: 'A execução excedeu o tempo limite no n8n. Tente novamente.' }, { status: 504, headers: { ...baseHeaders, 'X-Lab-Mode': 'error' } })
    
    // Explicit return for generic backend failure
    return NextResponse.json({ error: 'Não foi possível executar a demonstração agora. Tente novamente em instantes.' }, { status: 500, headers: { ...baseHeaders, 'X-Lab-Mode': 'error' } })
  }
}
