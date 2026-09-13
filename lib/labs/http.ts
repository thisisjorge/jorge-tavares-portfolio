import 'server-only'

export class HttpError extends Error {
  constructor(public status: number, message: string) { super(message) }
}

export type RateLimitGate = (request: Request) => Promise<{ allowed: boolean; retryAfter?: number }>
// Sem persistência no modo demo. Substituir por um limitador distribuído antes de conectar serviços pagos.
export const checkLabRateLimit: RateLimitGate = async () => ({ allowed: true })

export async function readBoundedJson(request: Request, limit = 12_000) {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) throw new HttpError(415, 'Envie o conteúdo como application/json.')
  if (Number(request.headers.get('content-length')) > limit) throw new HttpError(413, 'O conteúdo excede o limite permitido.')
  if (!request.body) throw new HttpError(400, 'O corpo da requisição é obrigatório.')
  const reader = request.body.getReader()
  const decoder = new TextDecoder()
  let total = 0
  let text = ''
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      total += value.byteLength
      if (total > limit) { await reader.cancel(); throw new HttpError(413, 'O conteúdo excede o limite permitido.') }
      text += decoder.decode(value, { stream: true })
    }
    text += decoder.decode()
  } finally { reader.releaseLock() }
  try { return JSON.parse(text) as unknown } catch { throw new HttpError(400, 'JSON inválido.') }
}
