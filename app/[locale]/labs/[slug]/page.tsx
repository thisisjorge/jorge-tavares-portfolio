import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { isLocale, locales, ogLocale } from '@/lib/i18n'
import { getLabDetailJsonLd } from '@/lib/json-ld'
import { getContent, site } from '@/lib/site-content'
import { LocalizedLabWorkspace } from '@/components/labs/localized-lab-workspace'

export function generateStaticParams() { return locales.flatMap(locale => getContent(locale).labs.map(lab => ({ locale, slug: lab.slug }))) }
export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const lab = getContent(locale).labs.find(item => item.slug === slug)
  if (!lab) return { title: getContent(locale).labPage.missing }
  const path = `/${locale}/labs/${lab.slug}`
  const fullTitle = `${lab.name} | ${site.name}`
  return {
    title: lab.name,
    description: lab.description,
    alternates: { canonical: path, languages: { 'pt-BR': `/pt/labs/${lab.slug}`, en: `/en/labs/${lab.slug}`, 'x-default': `/pt/labs/${lab.slug}` } },
    openGraph: {
      type: 'website',
      locale: ogLocale(locale),
      alternateLocale: locale === 'pt' ? ['en_US'] : ['pt_BR'],
      siteName: site.name,
      title: fullTitle,
      description: lab.description,
      url: `${site.url}${path}`,
      images: [{ url: '/og-jorge-v3.png', width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description: lab.description, images: ['/og-jorge-v3.png'] },
  }
}
export default async function LabPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const copy = getContent(locale)
  const lab = copy.labs.find(item => item.slug === slug)
  if (!lab) notFound()
  const jsonLd = getLabDetailJsonLd(locale, lab.slug)
  return <main id="main-content" className="lab-page container">
    {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
    <Link href={`/${locale}/labs`} className="breadcrumb"><ArrowLeft size={16} aria-hidden="true" /> {copy.labPage.back}</Link>
    <div className="lab-page-header"><div><span className="eyebrow">Lab {lab.number} / {lab.category}</span><h1>{lab.name}<span className="accent" aria-hidden="true">.</span></h1><p>{lab.description}</p></div><span className="lab-mode">{copy.labPage.interactive}</span></div>
    <LocalizedLabWorkspace key={slug} slug={lab.slug} steps={[...lab.steps]} locale={locale} />
    <div className="lab-page-bottom"><p>{copy.labPage.privacy}</p><nav aria-label={copy.labPage.others}><Link href={`/${locale}/labs`}><ArrowLeft size={16} aria-hidden="true" /> {copy.labPage.all}</Link>{copy.labs.filter(item => item.slug !== slug).map(item => <Link href={`/${locale}/labs/${item.slug}`} key={item.slug}>Lab {item.number} · {item.name}<ArrowUpRight size={16} aria-hidden="true" /></Link>)}</nav></div>
  </main>
}
