import { ArrowUpRight } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { getContent, site } from '@/lib/site-content'
import { SystemDiagram } from '@/components/system-diagram'

export function CapabilitiesSection({ locale }: { locale: Locale }) {
  const { capabilities, capabilitiesSection: copy } = getContent(locale)
  return <section className="capabilities-section container section" aria-labelledby="capabilities-title">
    <div className="capabilities-heading"><span className="eyebrow">{copy.kicker}</span><h2 id="capabilities-title">{copy.title}</h2><p>{copy.description}</p></div>
    <div className="capabilities">{capabilities.map((capability, index) => <div key={capability.title}><span className="capability-number">0{index + 1}</span><h3>{capability.title}</h3><ul>{capability.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div>
  </section>
}

function CourseGroup({ group, courses }: { group: string; courses: readonly { title: string; subtitle: string }[] }) {
  return <div className="course-group"><h4>{group}</h4><ul>{courses.map(course => <li key={course.title}><strong>{course.title}</strong><span>{course.subtitle}</span></li>)}</ul></div>
}

export function AboutSection({ locale }: { locale: Locale }) {
  const { about, courses } = getContent(locale)
  const cvSuffix = locale === 'pt' ? '' : '-en'
  return <section id="about" className="about-section" aria-labelledby="about-title"><div className="section container">
    <div className="section-kicker"><span className="eyebrow">{about.kicker}</span><span className="section-note">Jorge Tavares</span></div>
    <div className="about-grid">
      <div className="about-copy"><h2 id="about-title">{about.title}<br /><span>{about.accent}</span></h2>{about.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}<div className="cv-actions"><a href={`/jorge-tavares-cv-ats${cvSuffix}.pdf`} download className="action action-secondary">{about.cvAts}</a><a href={`/jorge-tavares-cv-visual${cvSuffix}.pdf`} download className="text-link">{about.cvVisual}</a></div><p className="cv-note">{about.cvNote}</p></div>
      <div className="about-diagram"><SystemDiagram locale={locale} /><p className="diagram-note">{about.diagramNote}</p></div>
    </div>
    <div className="learning-section">
      <div className="learning-heading"><span className="eyebrow">{about.education}</span><h3>{about.study}</h3></div>
      <div className="academic-course">{courses[0].courses.map(course => <div key={course.title}><h4>{course.title}</h4><p>{course.subtitle}</p></div>)}</div>
      <details className="education-details">
        <summary>{about.details} <span aria-hidden="true">+</span></summary>
        <div className="courses-grid">
          <div className="course-column">{courses.slice(1, 3).map(group => <CourseGroup key={group.group} {...group} />)}</div>
          <div className="course-column course-column-existing">{courses.slice(3).map(group => <CourseGroup key={group.group} {...group} />)}</div>
        </div>
      </details>
    </div>
  </div></section>
}

export function ContactSection({ locale }: { locale: Locale }) {
  const { contact } = getContent(locale)
  const { email, github, linkedin } = site.contact
  return <section id="contact" className="contact-section" aria-labelledby="contact-title"><div className="container"><div className="eyebrow">{contact.kicker}</div>
    <div className="contact-main"><h2 id="contact-title">{contact.title}</h2><div className="contact-invitation"><p>{contact.invitation}</p><a href={`mailto:${email}`} className="contact-email">{email}<ArrowUpRight size={22} aria-hidden="true" /></a></div></div>
    <div className="contact-bottom"><span>{contact.note}</span><div className="contact-links"><a href={github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={17} aria-hidden="true" /></a><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={17} aria-hidden="true" /></a></div></div>
  </div></section>
}
