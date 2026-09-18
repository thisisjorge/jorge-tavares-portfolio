'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, LoaderCircle } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { getLabCopy } from '@/lib/lab-copy'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { leadRequestSchema, supportRequestSchema } from '@/lib/labs/contracts'

export function LocalizedLabForm({ type, busy, onRun, onCancel, locale }: { type: 'lead' | 'support'; busy: boolean; onRun: (payload: unknown) => void; onCancel: () => void; locale: Locale }) {
  const copy = getLabCopy(locale).form
  const [values, setValues] = useState({ name: '', company: '', message: '', budget: '', urgency: '' })
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({})
  function update(key: keyof typeof values, value: string) { setValues(current => ({ ...current, [key]: value })); setErrors(current => ({ ...current, [key]: undefined })) }
  function errorFor(key: string) { if (!errors[key]?.[0]) return undefined; return locale === 'en' ? (key === 'message' ? 'Enter between 15 and 2,000 characters.' : 'Check this field.') : errors[key]?.[0] }
  function submit(event: FormEvent) { event.preventDefault(); const parsed = type === 'lead' ? leadRequestSchema.safeParse(values) : supportRequestSchema.safeParse({ message: values.message }); if (!parsed.success) { setErrors(parsed.error.flatten().fieldErrors); return } setErrors({}); onRun(parsed.data) }
  const rangeValues = ['under-2k', '2k-5k', '5k-15k', 'over-15k', 'undefined']
  const deadlineValues = ['low', 'medium', 'high']
  return <form onSubmit={submit} className="lab-form" noValidate>
    <div className="form-heading"><div><span className="result-label">{copy.input}</span><h2>{type === 'lead' ? copy.leadTitle : copy.supportTitle}</h2></div><button className="text-button" type="button" disabled={busy} onClick={() => { setValues(type === 'lead' ? { ...values, ...copy.leadExample, budget: '5k-15k', urgency: 'medium' } : { ...values, message: copy.supportExample }); setErrors({}) }}>{copy.example} <ArrowRight size={12} /></button></div>
    <FieldGroup>
      {type === 'lead' && <FieldGroup className="sm:flex-row"><Field data-disabled={busy} data-invalid={!!errors.name}><FieldLabel htmlFor="lead-name">{copy.name} <span className="optional">{copy.optional}</span></FieldLabel><Input id="lead-name" value={values.name} onChange={e => update('name', e.target.value)} maxLength={120} disabled={busy} placeholder={copy.fictionalName} autoComplete="off" aria-invalid={!!errors.name} /><FieldError>{errorFor('name')}</FieldError></Field><Field data-disabled={busy} data-invalid={!!errors.company}><FieldLabel htmlFor="lead-company">{copy.company} <span className="optional">{copy.optional}</span></FieldLabel><Input id="lead-company" value={values.company} onChange={e => update('company', e.target.value)} maxLength={120} disabled={busy} placeholder={copy.fictionalCompany} autoComplete="off" aria-invalid={!!errors.company} /><FieldError>{errorFor('company')}</FieldError></Field></FieldGroup>}
      <Field data-disabled={busy} data-invalid={!!errors.message}><FieldLabel htmlFor="lab-message">{type === 'lead' ? copy.project : copy.ticket} <span className="required-label">{copy.required}</span></FieldLabel><Textarea id="lab-message" value={values.message} onChange={e => update('message', e.target.value)} disabled={busy} required minLength={15} maxLength={2000} rows={type === 'lead' ? 5 : 9} placeholder={type === 'lead' ? copy.leadPlaceholder : copy.supportPlaceholder} aria-invalid={!!errors.message} aria-describedby="message-help message-error" /><div id="message-help" className="input-help"><span>{copy.fictional}</span><span>{values.message.length} / 2,000</span></div><FieldError id="message-error">{errorFor('message')}</FieldError></Field>
      {type === 'lead' && <FieldGroup className="sm:flex-row"><Field data-disabled={busy}><FieldLabel htmlFor="lead-budget">{copy.investment}</FieldLabel><select id="lead-budget" className="lab-select" value={values.budget} onChange={e => update('budget', e.target.value)} disabled={busy}><option value="">{copy.selectRange}</option>{rangeValues.map((value, index) => <option key={value} value={value}>{copy.ranges[index]}</option>)}</select></Field><Field data-disabled={busy}><FieldLabel htmlFor="lead-urgency">{copy.deadline}</FieldLabel><select id="lead-urgency" className="lab-select" value={values.urgency} onChange={e => update('urgency', e.target.value)} disabled={busy}><option value="">{copy.selectDeadline}</option>{deadlineValues.map((value, index) => <option key={value} value={value}>{copy.deadlines[index]}</option>)}</select></Field></FieldGroup>}
    </FieldGroup>
    <div className="form-actions"><button className="action action-primary" type="submit" disabled={busy}>{busy ? <><LoaderCircle size={15} className="spin" />{type === 'lead' ? copy.running : copy.runningSimulation}</> : <>{type === 'lead' ? copy.qualify : copy.analyze}<ArrowRight size={15} /></>}</button>{busy && <button type="button" className="text-button" onClick={onCancel}>{copy.cancel}</button>}</div>
  </form>
}
