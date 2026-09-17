import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { SelectedWork } from '@/components/selected-work'
import { LabsSection } from '@/components/labs-section'
import { AboutSection, CapabilitiesSection, ContactSection } from '@/components/portfolio-sections'

export default function Home() {
  return <main id="main-content">
    <section id="home" className="hero container" aria-labelledby="intro-title">
      <p className="eyebrow hero-intro">Jorge Tavares <span aria-hidden="true">/</span> Desenvolvimento web & automação</p>
      <div className="hero-route" aria-hidden="true">
        <svg viewBox="0 0 620 210" preserveAspectRatio="none">
          <path id="hero-route-path" className="hero-route-rail" d="M8 42 H188 C222 42 222 104 256 104 H396 C430 104 430 168 464 168 H612" />
          <circle cx="8" cy="42" r="4" /><circle cx="256" cy="104" r="4" /><circle cx="464" cy="168" r="4" /><circle cx="612" cy="168" r="4" />
          <circle className="hero-route-pulse" r="4.5">
            <animateMotion dur="8s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1;1" keyTimes="0;0.75;1">
              <mpath href="#hero-route-path" />
            </animateMotion>
            <animate attributeName="opacity" dur="8s" repeatCount="indefinite" values="0;1;1;0;0" keyTimes="0;0.03;0.75;0.8;1" />
          </circle>
        </svg>
      </div>
      <div className="hero-main">
        <div className="hero-copy">
          <h1 id="intro-title">Interfaces claras.<br /><span>Sistemas conectados.</span></h1>
          <p>Construo aplicações web e automações que conectam ferramentas, dados e IA. Da interface que você usa ao processo que acontece por trás.</p>
          <div className="hero-actions"><Link href="#work" className="action action-primary">Ver projetos</Link><Link href="#labs" className="action action-secondary">Executar um Lab</Link></div>
        </div>
        <aside className="hero-index" aria-label="Experimentos em destaque">
          <span className="eyebrow">Caderno de construção</span><p>Sistemas que você<br />pode colocar à prova.</p>
          <Link href="/labs/lead-qualification"><span className="index-number">01</span><span>Mensagem em lead</span><ArrowUpRight size={18} aria-hidden="true" /></Link>
          <Link href="/labs/support-triage"><span className="index-number">02</span><span>Ticket em prioridade</span><ArrowUpRight size={18} aria-hidden="true" /></Link>
          <Link href="/labs/automation-visualizer"><span className="index-number">03</span><span>Ideia em fluxo</span><ArrowUpRight size={18} aria-hidden="true" /></Link>
        </aside>
      </div>
      <div className="hero-foot"><span>Next.js · TypeScript · APIs · n8n</span><a href="#work">Trabalho selecionado <ArrowDown size={17} aria-hidden="true" /></a></div>
    </section>
    <SelectedWork /><LabsSection /><CapabilitiesSection /><AboutSection /><ContactSection />
  </main>
}
