import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { labs } from '@/lib/site-config'

export function LabsSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2'
  return <section id="labs" className="labs-section" aria-labelledby="labs-title"><div className="container section">
    <div className="section-kicker"><span className="eyebrow">02 / Laboratório aberto</span><span className="section-note">Experimentos interativos</span></div>
    <div className="section-heading"><Heading id="labs-title">Sistemas abertos<br /><span>à experimentação.</span></Heading><p>Use um exemplo, execute o fluxo e inspecione a resposta. Cada Lab conecta esta interface a uma automação real.</p></div>
    <div className="labs-list">{labs.map(lab => <Link href={`/labs/${lab.slug}`} key={lab.slug} className="lab-row"><span className="lab-number">{lab.number}</span><div className="lab-row-title"><h3>{lab.name}</h3><p>{lab.description}</p></div><span className="lab-row-cta">Abrir experimento <ArrowUpRight size={20} aria-hidden="true" /></span></Link>)}</div>
    <p className="labs-disclaimer">Use apenas dados fictícios. Os exemplos estão disponíveis dentro de cada Lab.</p>
  </div></section>
}
