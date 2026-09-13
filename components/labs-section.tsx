import Link from 'next/link'
import { ArrowUpRight, FlaskConical } from 'lucide-react'
import { labs } from '@/lib/site-config'

export function LabsSection() {
  return <section id="labs" className="labs-section"><div className="container section"><div className="section-kicker"><span className="eyebrow">02 / LABORATÓRIO ABERTO</span><span className="lab-mode"><i className="status-dot" />INTERATIVO · MODO DEMONSTRAÇÃO</span></div><div className="labs-intro"><div><h2>Não são screenshots.<br /><span>Experimente.</span></h2><p>Preencha, execute, inspecione. Pequenos sistemas para<br className="desktop-break" /> mostrar o que acontece entre a entrada e a resposta.</p></div><div className="lab-symbol" aria-hidden="true"><FlaskConical size={46} strokeWidth={1} /><span>PLAYGROUND / V.01</span></div></div><div className="labs-list">{labs.map(lab => <Link href={`/labs/${lab.slug}`} key={lab.slug} className="lab-row"><span className="lab-number">LAB_{lab.number}</span><div className="lab-row-title"><h3>{lab.name}</h3><p>{lab.short}</p></div><span className="lab-category">{lab.category}</span><span className="lab-row-arrow"><ArrowUpRight size={21} /></span></Link>)}</div><p className="labs-disclaimer">Respostas simuladas, interfaces reais. Nenhum dado é armazenado e nenhuma API de IA é chamada.</p></div></section>
}
