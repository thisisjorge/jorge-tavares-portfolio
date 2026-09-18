import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { isLocale, locales } from '@/lib/i18n'
import { getContent } from '@/lib/site-content'
import { LocalizedLabWorkspace } from '@/components/labs/localized-lab-workspace'

export function generateStaticParams() { return locales.flatMap(locale => getContent(locale).labs.map(lab => ({ locale, slug: lab.slug }))) }
export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const lab = getContent(locale).labs.find(item => item.slug === slug)
  if (!lab) return { title: getContent(locale).labPage.missing }
  const path = `/${locale}/labs/${lab.slug}`
  return { title: lab.name, description: lab.description, alternates: { canonical: path, languages: { 'pt-BR': `/pt/labs/${lab.slug}`, en: `/en/labs/${lab.slug}` } }, openGraph: { title: `${lab.name} | Jorge Tavares`, description: lab.description, url: path } }
}
export default async function LabPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const copy = getContent(locale)
  const lab = copy.labs.find(item => item.slug === slug)
  if (!lab) notFound()
  return <main id="main-content" className="lab-page container">
    <Link href={`/${locale}#labs`} className="breadcrumb"><ArrowLeft size={16} aria-hidden="true" /> {copy.labPage.back}</Link>
    <div className="lab-page-header"><div><span className="eyebrow">Lab {lab.number} / {lab.category}</span><h1>{lab.name}<span className="accent">.</span></h1><p>{lab.description}</p></div><span className="lab-mode">{copy.labPage.interactive}</span></div>
    <LocalizedLabWorkspace key={slug} slug={lab.slug} steps={[...lab.steps]} locale={locale} />
    <div className="lab-page-bottom"><p>{copy.labPage.privacy}</p><nav aria-label={copy.labPage.others}><Link href={`/${locale}#labs`}><ArrowLeft size={16} aria-hidden="true" /> {copy.labPage.all}</Link>{copy.labs.filter(item => item.slug !== slug).map(item => <Link href={`/${locale}/labs/${item.slug}`} key={item.slug}>Lab {item.number} · {item.name}<ArrowUpRight size={16} aria-hidden="true" /></Link>)}</nav></div>
  </main>
}
