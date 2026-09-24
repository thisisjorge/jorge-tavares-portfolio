'use client'

import { useEffect, useRef, useState } from 'react'
import type { LabSlug } from '@/lib/site-config'
import type { LabResult } from '@/lib/labs/contracts'
import { executeLab } from '@/lib/labs/client'
import { LAB_CLIENT_TIMEOUT_MS } from '@/lib/labs/timeouts'

function waitForAnimation(milliseconds: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const onAbort = () => { clearTimeout(timer); reject(new DOMException('Execução cancelada', 'AbortError')) }
    const timer = setTimeout(() => { signal.removeEventListener('abort', onAbort); resolve() }, milliseconds)
    signal.addEventListener('abort', onAbort, { once: true })
  })
}

export function useLabExecution(slug: LabSlug, stepCount: number) {
  const [result, setResult] = useState<LabResult | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [stage, setStage] = useState(-1)
  const [elapsed, setElapsed] = useState(0)
  const active = useRef<AbortController | null>(null)
  useEffect(() => () => active.current?.abort(), [])

  async function run(payload: unknown) {
    if (active.current) return
    const controller = new AbortController()
    active.current = controller
    setBusy(true); setError(''); setResult(null); setStage(0); setElapsed(0)
    const started = performance.now()
    const count = slug === 'automation-visualizer' && (payload as { simulateError: boolean }).simulateError ? 4 : stepCount
    const timer = setInterval(() => {
      if (controller.signal.aborted) return
      const duration = performance.now() - started
      setElapsed(duration)
      setStage(Math.min(Math.floor(duration / 420), count - 1))
    }, 100)
    const timeout = setTimeout(() => controller.abort('timeout'), LAB_CLIENT_TIMEOUT_MS)
    try {
      const [data] = await Promise.all([executeLab(slug, payload, controller.signal), waitForAnimation(count * 420, controller.signal)])
      if (controller.signal.aborted) return
      setResult(data); setElapsed(performance.now() - started)
      setStage('failedStep' in data && data.failedStep ? count - 1 : stepCount)
    } catch (cause) {
      if (!controller.signal.aborted || controller.signal.reason === 'timeout') setError(controller.signal.reason === 'timeout' ? 'Tempo limite de 65 segundos excedido. Tente novamente.' : cause instanceof Error ? cause.message : 'Não foi possível executar. Verifique sua conexão.')
    } finally {
      clearInterval(timer); clearTimeout(timeout)
      if (active.current === controller) {
        active.current = null
        if (!controller.signal.aborted || controller.signal.reason === 'timeout') setBusy(false)
      }
    }
  }
  function cancel() { active.current?.abort(); active.current = null; setBusy(false); setStage(-1); setElapsed(0); setError('Execução cancelada. Você pode tentar novamente.') }
  return { result, busy, error, stage, elapsed, run, cancel }
}
