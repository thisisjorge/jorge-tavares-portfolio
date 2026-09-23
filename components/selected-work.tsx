import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { getContent } from '@/lib/site-content'
import { getEditorial } from '@/lib/editorial-projects'

export function SelectedWork({ locale }: { locale: Locale }) {
  const { work } = getContent(locale)
  const { work: copy } = getEditorial(locale)

  return <section id="work" className="work-section paper" aria-labelledby="work-title"><div className="container section">
    <div className="section-kicker"><span className="eyebrow">{work.kicker}</span><span className="section-note">{copy.note}</span></div>
    <div className="section-heading"><h2 id="work-title">{copy.title}</h2><p>{copy.description}</p></div>
    <div className="selected-cases">{copy.projects.map((project, index) =>
      <article key={project.id} className={'case-study' + (index === 0 ? ' case-study--featured' : '')}>
        <a href={project.href} target="_blank" rel="noopener noreferrer" className="case-image-link" aria-label={copy.visit + ' ' + project.title + copy.newTab}>
          <div className="case-image-frame">
            <Image src={project.image} alt={project.imageAlt} width={1440} height={900} sizes="(max-width: 900px) 100vw, 65vw" priority={index === 0} />
            {'detailImage' in project && <Image className="case-detail-image" src={project.detailImage} alt={project.detailAlt} width={390} height={844} sizes="(max-width: 759px) 1px, 190px" />}
          </div>
          <span className="case-image-caption">{project.domain} <ArrowUpRight size={18} aria-hidden="true" /></span>
        </a>
        <div className="case-copy">
          <p className="eyebrow">{String(index + 1).padStart(2, '0')} / {project.category}</p>
          <h3>{project.title}</h3>
          <p className="case-summary">{project.summary}</p>
          <dl className="case-details">
            <div><dt>{copy.context}</dt><dd>{project.context}</dd></div>
            <div><dt>{copy.delivery}</dt><dd>{project.delivery}</dd></div>
            <div><dt>{copy.stack}</dt><dd>{project.stack}</dd></div>
          </dl>
          <div className="case-links">
            <a href={project.href} target="_blank" rel="noopener noreferrer" className="text-link">{copy.visit} <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only">{copy.newTab}</span></a>
            {'repository' in project && <a href={project.repository} target="_blank" rel="noopener noreferrer" className="text-link">{copy.repository} <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only">{copy.newTab}</span></a>}
          </div>
        </div>
      </article>
    )}</div>
  </div></section>
}
