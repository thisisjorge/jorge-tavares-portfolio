import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { SystemDiagram } from '@/components/system-diagram'
import { SelectedWork } from '@/components/selected-work'
import { LabsSection } from '@/components/labs-section'
import { AboutSection, ContactSection } from '@/components/portfolio-sections'

export default function Home() {
  return <main id="main-content">
    <section id="home" className="hero container">
      <div className="hero-main"><div className="hero-copy"><div className="eyebrow"><span className="status-dot" />DESENVOLVEDOR DE SISTEMAS DIGITAIS</div><h1>Web, automação<br />e IA.<br /><span>Melhor juntas.</span></h1><p>Construo interfaces, conecto ferramentas e transformo processos manuais em sistemas que trabalham juntos.</p><div className="hero-actions"><Link href="#work" className="action action-primary">Explorar projetos <ArrowUpRight size={17} /></Link><Link href="#labs" className="action action-secondary">Abrir Labs <ArrowRight size={17} /></Link></div></div><SystemDiagram /></div>
      <div className="hero-foot"><span>DA INTERFACE AO DADO. DE PONTA A PONTA.</span><a href="#work" aria-label="Descer até projetos"><span>CONTINUE EXPLORANDO</span><ArrowDown size={14} /></a></div>
    </section>
    <div className="expertise-strip"><div className="container"><span>WEB</span><i /> <span>AUTOMAÇÃO</span><i /><span>INTELIGÊNCIA ARTIFICIAL</span><i /><span>APIs</span><i /><span>DADOS</span><span className="strip-note">PARTES DIFERENTES. UM ÚNICO SISTEMA.</span></div></div>
    <SelectedWork />
    <LabsSection />
    <AboutSection />
    <ContactSection />
  </main>
}
