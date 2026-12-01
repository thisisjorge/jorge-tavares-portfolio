import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { getContent } from '@/lib/site-content'
import { getEditorial } from '@/lib/editorial-projects'

export function LabsSection({ locale, standalone = false }: { locale: Locale; standalone?: boolean }) {
  const { labs, labsSection } = getContent(locale)
  const { labs: extra, work } = getEditorial(locale)
  const Heading = standalone ? 'h1' : 'h2'
  const GroupHeading = standalone ? 'h2' : 'h3'
  const ItemHeading = standalone ? 'h3' : 'h4'
  const labOrder = ['automation-visualizer', 'lead-qualification', 'support-triage']
  const orderedLabs = [...labs].sort((a, b) => labOrder.indexOf(a.slug) - labOrder.indexOf(b.slug))

  return <section id="labs" className="labs-section" aria-labelledby="labs-title"><div className="container section">
    <div className="section-kicker"><span className="eyebrow">{labsSection.kicker}</span>{standalone ? <span className="section-note">{labsSection.note}</span> : <Link href={`/${locale}/labs`} className="section-note text-link">{labsSection.note} <ArrowUpRight size={15} aria-hidden="true" /></Link>}</div>
    <div className="section-heading"><Heading id="labs-title">{labsSection.title}<br /><span>{labsSection.accent}</span></Heading><p>{extra.description}</p></div>
    <GroupHeading className="labs-group-title">{extra.liveLabel}</GroupHeading>
    <div className="labs-list">{orderedLabs.map((lab, index) => <Link href={'/' + locale + '/labs/' + lab.slug} key={lab.slug} className="lab-row"><span className="lab-number">{String(index + 1).padStart(2, '0')}</span><div className="lab-row-title"><ItemHeading>{lab.name}</ItemHeading><p>{lab.description}</p></div><span className="lab-row-cta">{labsSection.open} <ArrowUpRight size={20} aria-hidden="true" /></span></Link>)}</div>
    <p className="labs-disclaimer">{labsSection.disclaimer}</p>
    <GroupHeading className="labs-group-title labs-group-title--later">{extra.projectsLabel}</GroupHeading>
    <div className="labs-list">{extra.items.map((lab, index) => {
      const repoUrl = 'repository' in lab ? lab.repository : undefined
      return <article key={lab.name} className="lab-row lab-row--project">
        <span className="lab-number">{String(index + 4).padStart(2, '0')}</span>
        <div className="lab-row-title">
          <ItemHeading><a href={lab.href} target="_blank" rel="noopener noreferrer">{lab.name}<span className="sr-only">{work.newTab}</span></a></ItemHeading>
          <p>{lab.description}</p>
        </div>
        <div className="lab-row-cta lab-row-cta--links">
          <a href={lab.href} target="_blank" rel="noopener noreferrer" className="lab-row-link">{extra.openProject} <ArrowUpRight size={20} aria-hidden="true" /><span className="sr-only">{work.newTab}</span></a>
          {repoUrl && <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="lab-row-link lab-row-link--secondary">{extra.repositoryLabel} <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only">{work.newTab}</span></a>}
        </div>
      </article>
    })}</div>
  </div></section>
}
