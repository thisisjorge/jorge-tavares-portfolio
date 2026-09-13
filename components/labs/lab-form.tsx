'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, LoaderCircle } from 'lucide-react'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { leadRequestSchema, supportRequestSchema } from '@/lib/labs/contracts'

const leadExample = { name: 'Alex', company: 'Estúdio Exemplo', message: 'Recebemos pedidos pelo site e copiamos tudo manualmente para o CRM. Precisamos automatizar a qualificação dos leads e enviar o primeiro contato com base no tipo de projeto.', budget: '5k-15k', urgency: 'medium' }
const supportExample = 'Não consigo acessar minha conta desde esta manhã. Ao tentar fazer login, aparece um erro 500. Preciso acessar meus projetos ainda hoje. Podem verificar?'

export function LabForm({ type, busy, onRun, onCancel }: { type: 'lead' | 'support'; busy: boolean; onRun: (payload: unknown) => void; onCancel: () => void }) {
  const [values, setValues] = useState({ name: '', company: '', message: '', budget: '', urgency: '' })
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({})
  function update(key: keyof typeof values, value: string) { setValues(current => ({ ...current, [key]: value })); setErrors(current => ({ ...current, [key]: undefined })) }
  function submit(event: FormEvent) {
    event.preventDefault()
    const parsed = type === 'lead' ? leadRequestSchema.safeParse(values) : supportRequestSchema.safeParse({ message: values.message })
    if (!parsed.success) { setErrors(parsed.error.flatten().fieldErrors); return }
    setErrors({}); onRun(parsed.data)
  }
  return <form onSubmit={submit} className="lab-form" noValidate>
    <div className="form-heading"><div><span className="result-label">01 / ENTRADA</span><h2>{type === 'lead' ? 'O contexto da oportunidade' : 'O que aconteceu?'}</h2></div><button className="text-button" type="button" disabled={busy} onClick={() => { setValues(type === 'lead' ? leadExample : { ...values, message: supportExample }); setErrors({}) }}>Usar exemplo <ArrowRight size={12} /></button></div>
    <FieldGroup>
      {type === 'lead' && <FieldGroup className="sm:flex-row"><Field data-disabled={busy} data-invalid={!!errors.name}><FieldLabel htmlFor="lead-name">Nome <span className="optional">opcional</span></FieldLabel><Input id="lead-name" value={values.name} onChange={e => update('name', e.target.value)} maxLength={120} disabled={busy} placeholder="Nome fictício" autoComplete="off" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} /><FieldError id="name-error">{errors.name?.[0]}</FieldError></Field><Field data-disabled={busy} data-invalid={!!errors.company}><FieldLabel htmlFor="lead-company">Empresa <span className="optional">opcional</span></FieldLabel><Input id="lead-company" value={values.company} onChange={e => update('company', e.target.value)} maxLength={120} disabled={busy} placeholder="Empresa fictícia" autoComplete="off" aria-invalid={!!errors.company} aria-describedby={errors.company ? 'company-error' : undefined} /><FieldError id="company-error">{errors.company?.[0]}</FieldError></Field></FieldGroup>}
      <Field data-disabled={busy} data-invalid={!!errors.message}><FieldLabel htmlFor="lab-message">{type === 'lead' ? 'Sobre o projeto' : 'Ticket de suporte'} <span className="required-label">obrigatório</span></FieldLabel><Textarea id="lab-message" value={values.message} onChange={e => update('message', e.target.value)} disabled={busy} required minLength={15} maxLength={2000} rows={type === 'lead' ? 5 : 9} placeholder={type === 'lead' ? 'Qual processo você gostaria de simplificar? Quais ferramentas já utiliza?' : 'Descreva uma situação fictícia: o problema, o impacto e o que já foi tentado.'} aria-invalid={!!errors.message} aria-describedby="message-help message-error" /><div id="message-help" className="input-help"><span>Use apenas informações fictícias.</span><span>{values.message.length} / 2.000</span></div><FieldError id="message-error">{errors.message?.[0]}</FieldError></Field>
      {type === 'lead' && <FieldGroup className="sm:flex-row"><Field data-disabled={busy}><FieldLabel htmlFor="lead-budget">Investimento estimado</FieldLabel><select id="lead-budget" className="lab-select" value={values.budget} onChange={e => update('budget', e.target.value)} disabled={busy}><option value="">Selecione uma faixa</option><option value="under-2k">Até R$ 2.000</option><option value="2k-5k">R$ 2.000 – R$ 5.000</option><option value="5k-15k">R$ 5.000 – R$ 15.000</option><option value="over-15k">Acima de R$ 15.000</option><option value="undefined">Ainda não definido</option></select></Field><Field data-disabled={busy}><FieldLabel htmlFor="lead-urgency">Prazo</FieldLabel><select id="lead-urgency" className="lab-select" value={values.urgency} onChange={e => update('urgency', e.target.value)} disabled={busy}><option value="">Selecione o prazo</option><option value="low">Sem urgência</option><option value="medium">Próximos meses</option><option value="high">O mais breve possível</option></select></Field></FieldGroup>}
    </FieldGroup>
    <div className="form-actions"><button className="action action-primary" type="submit" disabled={busy}>{busy ? <><LoaderCircle size={15} className="spin" />{type === 'lead' ? 'Executando' : 'Executando simulação'}</> : <>{type === 'lead' ? 'Qualificar lead' : 'Analisar ticket'}<ArrowRight size={15} /></>}</button>{busy && <button type="button" className="text-button" onClick={onCancel}>Cancelar</button>}</div>
  </form>
}
