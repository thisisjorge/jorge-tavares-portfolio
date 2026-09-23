import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { getContent } from '@/lib/site-content'
import { getEditorial } from '@/lib/editorial-projects'

export function LabsSection({ locale, standalone = false }: { locale: Locale; standalone?: boolean }) {
  const { labs, labsSection } = getContent(locale)
  const { labs: extra, work } = getEditorial(locale)
  const Heading = standalone ? 'h1' : 'h2'
  const labOrder = ['automation-visualizer', 'lead-qualification', 'support-triage']
  const orderedLabs = [...labs].sort((a, b) => labOrder.indexOf(a.slug) - labOrder.indexOf(b.slug))

  return <section id="labs" className="labs-section" aria-labelledby="labs-title"><div className="container section">
    <div className="section-kicker"><span className="eyebrow">{labsSection.kicker}</span><span className="section-note">{labsSection.note}</span></div>
    <div className="section-heading"><Heading id="labs-title">{labsSection.title}<br /><span>{labsSection.accent}</span></Heading><p>{extra.description}</p></div>
    <h3 className="labs-group-title">{extra.liveLabel}</h3>
    <div className="labs-list">{orderedLabs.map((lab, index) => <Link href={'/' + locale + '/labs/' + lab.slug} key={lab.slug} className="lab-row"><span className="lab-number">{String(index + 1).padStart(2, '0')}</span><div className="lab-row-title"><h4>{lab.name}</h4><p>{lab.description}</p></div><span className="lab-row-cta">{labsSection.open} <ArrowUpRight size={20} aria-hidden="true" /></span></Link>)}</div>
    <p className="labs-disclaimer">{labsSection.disclaimer}</p>
    <h3 className="labs-group-title labs-group-title--later">{extra.projectsLabel}</h3>
    <div className="labs-list">{extra.items.map((lab, index) => {
      const content = <>
        <span className="lab-number">{String(index + 4).padStart(2, '0')}</span>
        <div className="lab-row-title"><h4>{lab.name}</h4><p>{lab.description}</p></div>
        <span className="lab-row-cta">{'href' in lab ? extra.openProject : extra.prototype}{'href' in lab && <ArrowUpRight size={20} aria-hidden="true" />}</span>
      </>
      return 'href' in lab
        ? <a key={lab.name} href={lab.href} target="_blank" rel="noopener noreferrer" className="lab-row lab-row--project">{content}<span className="sr-only">{work.newTab}</span></a>
        : <article key={lab.name} className="lab-row lab-row--project lab-row--static">{content}</article>
    })}</div>
  </div></section>
}
