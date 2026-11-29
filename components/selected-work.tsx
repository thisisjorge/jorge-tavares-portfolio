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
    <div className="selected-cases">{copy.projects.map((project, index) => {
      const hasDetail = 'detailImage' in project
      const isLightDetail = 'detailTheme' in project && project.detailTheme === 'light'
      const visitText = 'visitLabel' in project ? project.visitLabel : copy.visit
      const className = [
        'case-study',
        hasDetail ? 'case-study--featured' : '',
        isLightDetail ? 'case-study--light-detail' : '',
      ].filter(Boolean).join(' ')

      return <article key={project.id} className={className}>
        <a href={project.href} target="_blank" rel="noopener noreferrer" className="case-image-link" aria-label={visitText + ' ' + project.title + copy.newTab}>
          <div className="case-image-frame">
            <Image src={project.image} alt={project.imageAlt} width={1600} height={1000} sizes="(max-width: 900px) 100vw, 65vw" priority={index === 0} />
            {hasDetail && <Image className="case-detail-image" src={project.detailImage} alt={project.detailAlt} width={585} height={1266} sizes="(max-width: 759px) 22vw, 220px" />}
          </div>
          <span className="case-image-caption">{project.domain} <ArrowUpRight size={18} aria-hidden="true" /></span>
        </a>
        <div className="case-copy">
          <p className="eyebrow">{String(index + 1).padStart(2, '0')} / {project.category}</p>
          <h3>{project.title}</h3>
          <p className="case-summary">{project.summary}</p>
          {'highlights' in project && <ul className="case-highlights" aria-label={project.title}>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>}
          <dl className="case-details">
            <div><dt>{copy.context}</dt><dd>{project.context}</dd></div>
            <div><dt>{copy.delivery}</dt><dd>{project.delivery}</dd></div>
            <div><dt>{copy.stack}</dt><dd>{project.stack}</dd></div>
          </dl>
          <div className="case-links">
            <a href={project.href} target="_blank" rel="noopener noreferrer" className="text-link">{visitText}<span className="sr-only"> {project.title}</span> <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only">{copy.newTab}</span></a>
            {'repository' in project && <a href={project.repository} target="_blank" rel="noopener noreferrer" className="text-link">{copy.repository} <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only">{copy.newTab}</span></a>}
          </div>
        </div>
      </article>
    })}</div>
  </div></section>
}
