import { NextResponse } from 'next/server'
import { leadRequestSchema, leadResponseSchema, supportRequestSchema, supportResponseSchema, workflowRequestSchema, workflowResponseSchema } from '@/lib/labs/contracts'
import { labService } from '@/lib/labs/service'
import { checkLabRateLimit, HttpError, readBoundedJson } from '@/lib/labs/http'
import { ZodError } from 'zod'

export const maxDuration = 15
const headers = { 'Cache-Control': 'no-store', 'X-Lab-Mode': 'mock' }

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!['lead-qualification', 'support-triage', 'automation-visualizer'].includes(slug)) return NextResponse.json({ error: 'Experimento não encontrado.' }, { status: 404, headers })
  try {
    const limit = await checkLabRateLimit(request)
    if (!limit.allowed) return NextResponse.json({ error: 'Muitas solicitações. Aguarde antes de tentar novamente.' }, { status: 429, headers: { ...headers, 'Retry-After': String(limit.retryAfter ?? 60) } })
    const input = await readBoundedJson(request)
    const signal = AbortSignal.any([request.signal, AbortSignal.timeout(8_000)])
    if (slug === 'lead-qualification') {
      const result = await labService.qualifyLead(leadRequestSchema.parse(input), signal)
      return NextResponse.json(leadResponseSchema.parse(result), { headers })
    }
    if (slug === 'support-triage') {
      const result = await labService.triageSupport(supportRequestSchema.parse(input), signal)
      return NextResponse.json(supportResponseSchema.parse(result), { headers })
    }
    const result = await labService.executeWorkflow(workflowRequestSchema.parse(input), signal)
    return NextResponse.json(workflowResponseSchema.parse(result), { headers })
  } catch (error) {
    if (error instanceof HttpError) return NextResponse.json({ error: error.message }, { status: error.status, headers })
    if (error instanceof ZodError) return NextResponse.json({ error: 'Verifique os campos enviados.', fields: error.flatten().fieldErrors }, { status: 422, headers })
    if (error instanceof Error && ['TimeoutError', 'AbortError'].includes(error.name)) return NextResponse.json({ error: 'A execução excedeu o tempo limite. Tente novamente.' }, { status: 504, headers })
    return NextResponse.json({ error: 'Não foi possível concluir a execução. Tente novamente.' }, { status: 500, headers })
  }
}
