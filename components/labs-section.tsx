import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { getContent } from '@/lib/site-content'

export function LabsSection({ locale, standalone = false }: { locale: Locale; standalone?: boolean }) {
  const { labs, labsSection } = getContent(locale)
  const Heading = standalone ? 'h1' : 'h2'
  return <section id="labs" className="labs-section" aria-labelledby="labs-title"><div className="container section">
    <div className="section-kicker"><span className="eyebrow">{labsSection.kicker}</span><span className="section-note">{labsSection.note}</span></div>
    <div className="section-heading"><Heading id="labs-title">{labsSection.title}<br /><span>{labsSection.accent}</span></Heading><p>{labsSection.description}</p></div>
    <div className="labs-list">{labs.map(lab => <Link href={`/${locale}/labs/${lab.slug}`} key={lab.slug} className="lab-row"><span className="lab-number">{lab.number}</span><div className="lab-row-title"><h3>{lab.name}</h3><p>{lab.description}</p></div><span className="lab-row-cta">{labsSection.open} <ArrowUpRight size={20} aria-hidden="true" /></span></Link>)}</div>
    <p className="labs-disclaimer">{labsSection.disclaimer}</p>
  </div></section>
}
