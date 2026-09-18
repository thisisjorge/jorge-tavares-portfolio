import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { getContent } from '@/lib/site-content'

export function SelectedWork({ locale }: { locale: Locale }) {
  const { project, work } = getContent(locale)
  return <section id="work" className="work-section paper" aria-labelledby="work-title"><div className="container section">
    <div className="section-kicker"><span className="eyebrow">{work.kicker}</span><span className="section-note">{work.note}</span></div>
    <div className="section-heading"><h2 id="work-title">{work.title}</h2><p>{work.description}</p></div>
    <article className="case-study">
      <a href={project.link} target="_blank" rel="noopener noreferrer" className="case-image-link" aria-label={work.imageLabel}>
        <div className="case-image-frame"><Image src="/clinic-published.jpg" alt={work.imageAlt} width={1440} height={1000} sizes="(max-width: 900px) 100vw, 65vw" loading="eager" /></div>
        <span className="case-image-caption">clinicalapidarestetica.com.br <ArrowUpRight size={18} aria-hidden="true" /></span>
      </a>
      <div className="case-copy"><p className="eyebrow">{work.category}</p><h3>{project.title}</h3>
        <dl className="case-details"><div><dt>{work.context}</dt><dd>{work.contextText}</dd></div><div><dt>{work.delivery}</dt><dd>{work.deliveryText}</dd></div><div><dt>{work.stack}</dt><dd>{project.tech.join(' · ')}</dd></div></dl>
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-link">{work.visit} <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only">{work.newTab}</span></a>
      </div>
    </article>
  </div></section>
}
