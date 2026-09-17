import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/lib/site-config'

export function SelectedWork() {
  const project = projects.find(item => item.slug === 'clinica-lapidar')
  if (!project?.link) return null
  return <section id="work" className="work-section paper" aria-labelledby="work-title"><div className="container section">
    <div className="section-kicker"><span className="eyebrow">01 / Trabalho selecionado</span><span className="section-note">Website publicado</span></div>
    <div className="section-heading"><h2 id="work-title">Do projeto<br />ao navegador.</h2><p>Uma presença digital para apresentar serviços e facilitar o primeiro contato.</p></div>
    <article className="case-study">
      <a href={project.link} target="_blank" rel="noopener noreferrer" className="case-image-link" aria-label="Visitar o site da Clínica Lapidar, abre em nova aba">
        <div className="case-image-frame"><Image src="/clinic-published.jpg" alt="Página publicada da Clínica Lapidar, com apresentação da clínica e acesso aos tratamentos." width={1440} height={1000} sizes="(max-width: 900px) 100vw, 65vw" loading="eager" /></div>
        <span className="case-image-caption">clinicalapidarestetica.com.br <ArrowUpRight size={18} aria-hidden="true" /></span>
      </a>
      <div className="case-copy"><p className="eyebrow">Web / Saúde & estética</p><h3>{project.title}</h3>
        <dl className="case-details"><div><dt>O contexto</dt><dd>Apresentar a clínica e seus tratamentos, com caminhos claros para contato e localização.</dd></div><div><dt>A entrega</dt><dd>Website institucional responsivo, domínio próprio e integração com WhatsApp e Google Maps.</dd></div><div><dt>Stack</dt><dd>{project.tech.join(' · ')}</dd></div></dl>
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-link">Visitar site publicado <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a>
      </div>
    </article>
  </div></section>
}
