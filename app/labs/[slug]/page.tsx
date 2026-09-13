import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { labs } from '@/lib/site-config'
import { LabWorkspace } from '@/components/labs/lab-workspace'

export function generateStaticParams() { return labs.map(lab => ({ slug: lab.slug })) }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const lab = labs.find(item => item.slug === slug)
  if (!lab) return { title: 'Lab não encontrado' }
  return { title: lab.name, description: lab.description, alternates: { canonical: `/labs/${lab.slug}` }, openGraph: { title: `${lab.name} — Jorge Tavares`, description: lab.description, url: `/labs/${lab.slug}` } }
}

export default async function LabPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const lab = labs.find(item => item.slug === slug)
  if (!lab) notFound()
  return <main id="main-content" className="lab-page container"><Link href="/#labs" className="breadcrumb"><ArrowLeft size={13} /> VOLTAR AO LABORATÓRIO</Link><div className="lab-page-header"><div><span className="eyebrow">LAB_{lab.number} / {lab.category}</span><h1>{lab.name}<span className="accent">.</span></h1><p>{lab.description}</p></div><span className="lab-mode"><i className="status-dot" />MODO DEMONSTRAÇÃO</span></div><LabWorkspace key={slug} slug={lab.slug} steps={[...lab.steps]} /><div className="lab-page-bottom"><p>Este experimento usa regras determinísticas para simular uma análise. Não utiliza modelos de IA nem armazena entradas. Use apenas dados fictícios.</p><nav aria-label="Outros experimentos">{labs.filter(item => item.slug !== slug).map(item => <Link href={`/labs/${item.slug}`} key={item.slug}>LAB_{item.number} · {item.name}<ArrowUpRight size={13} /></Link>)}</nav></div></main>
}
