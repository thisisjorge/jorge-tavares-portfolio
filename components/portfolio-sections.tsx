import { ArrowUpRight } from 'lucide-react'
import { capabilities, siteConfig, courses } from '@/lib/site-config'
import { SystemDiagram } from '@/components/system-diagram'

export function CapabilitiesSection() {
  return <section className="capabilities-section container section" aria-labelledby="capabilities-title">
    <div className="capabilities-heading"><span className="eyebrow">03 / Como construo</span><h2 id="capabilities-title">Entre a interface<br />e os dados.</h2><p>Trabalho nas conexões que fazem um sistema funcionar de ponta a ponta.</p></div>
    <div className="capabilities">{capabilities.map((capability, index) => <div key={capability.title}><span className="capability-number">0{index + 1}</span><h3>{capability.title}</h3><ul>{capability.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div>
  </section>
}

export function AboutSection() {
  return <section id="about" className="about-section" aria-labelledby="about-title"><div className="section container">
    <div className="section-kicker"><span className="eyebrow">04 / Por trás dos sistemas</span><span className="section-note">Jorge Tavares</span></div>
    <div className="about-grid">
      <div className="about-copy"><h2 id="about-title">Gosto de entender<br /><span>como as partes se conectam.</span></h2><p>Meu trabalho reúne desenvolvimento web, automação e IA aplicada. Construo interfaces e conecto ferramentas para transformar processos manuais em sistemas digitais.</p><p>Este portfólio também faz parte desse trabalho: uma aplicação Next.js com Labs que executam workflows e retornam dados estruturados.</p><div className="cv-actions"><a href="/jorge-tavares-cv-ats.pdf" download className="action action-secondary">Baixar CV ATS</a><a href="/jorge-tavares-cv-visual.pdf" download className="text-link">Baixar CV visual</a></div><p className="cv-note">ATS para processos seletivos. Visual para uma leitura rápida.</p></div>
      <div className="about-diagram"><SystemDiagram /><p className="diagram-note">Modelo interativo das camadas de um sistema. Esta simulação é visual; as execuções reais estão nos Labs.</p></div>
    </div>
    <div className="learning-section"><div className="learning-heading"><span className="eyebrow">Formação</span><h3>O estudo continua.</h3></div><div className="learning-content">
      <div className="academic-course">{courses[0].courses.map(course => <div key={course.title}><h4>{course.title}</h4><p>{course.subtitle}</p></div>)}</div>
      <details className="education-details"><summary>Cursos e formação complementar <span aria-hidden="true">+</span></summary><div className="courses-grid">{courses.slice(1).map(group => <div key={group.group} className="course-group"><h4>{group.group}</h4><ul>{group.courses.map(course => <li key={course.title}><strong>{course.title}</strong><span>{course.subtitle}</span></li>)}</ul></div>)}</div></details>
    </div></div>
  </div></section>
}

export function ContactSection() {
  const { email, github, linkedin } = siteConfig.contact
  return <section id="contact" className="contact-section" aria-labelledby="contact-title"><div className="container"><div className="eyebrow">05 / Contato</div>
    <div className="contact-main"><h2 id="contact-title">O que vamos<br />construir?</h2><div className="contact-invitation"><p>Tem um projeto, uma integração para resolver ou uma oportunidade de trabalho?</p><a href={`mailto:${email}`} className="contact-email">{email}<ArrowUpRight size={22} aria-hidden="true" /></a></div></div>
    <div className="contact-bottom"><span>Web, automação e IA aplicada.</span><div className="contact-links"><a href={github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a></div></div>
  </div></section>
}
