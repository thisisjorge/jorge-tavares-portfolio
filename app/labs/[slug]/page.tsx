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
  return <main id="main-content" className="lab-page container">
    <Link href="/#labs" className="breadcrumb"><ArrowLeft size={16} aria-hidden="true" /> Voltar aos Labs</Link>
    <div className="lab-page-header"><div><span className="eyebrow">Lab {lab.number} / {lab.category}</span><h1>{lab.name}<span className="accent">.</span></h1><p>{lab.description}</p></div><span className="lab-mode">Experimento interativo</span></div>
    <LabWorkspace key={slug} slug={lab.slug} steps={[...lab.steps]} />
    <div className="lab-page-bottom"><p>Use dados fictícios para testar este Lab. Nenhuma informação pessoal ou confidencial deve ser enviada.</p><nav aria-label="Outros experimentos"><Link href="/#labs"><ArrowLeft size={16} aria-hidden="true" /> Todos os Labs</Link>{labs.filter(item => item.slug !== slug).map(item => <Link href={`/labs/${item.slug}`} key={item.slug}>Lab {item.number} · {item.name}<ArrowUpRight size={16} aria-hidden="true" /></Link>)}</nav></div>
  </main>
}
