import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LabsSection } from '@/components/labs-section'
import { isLocale, ogLocale } from '@/lib/i18n'
import { getLabsIndexJsonLd } from '@/lib/json-ld'
import { getContent, site } from '@/lib/site-content'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const { meta, labsSection } = getContent(locale)
  const path = `/${locale}/labs`
  const fullTitle = `${meta.labsTitle} | ${site.name}`
  return {
    title: meta.labsTitle,
    description: labsSection.description,
    alternates: { canonical: path, languages: { 'pt-BR': '/pt/labs', en: '/en/labs', 'x-default': '/pt/labs' } },
    openGraph: {
      type: 'website',
      locale: ogLocale(locale),
      alternateLocale: locale === 'pt' ? ['en_US'] : ['pt_BR'],
      siteName: site.name,
      title: fullTitle,
      description: labsSection.description,
      url: `${site.url}${path}`,
      images: [{ url: '/og-jorge-v3.png', width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description: labsSection.description, images: ['/og-jorge-v3.png'] },
  }
}
export default async function LabsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const jsonLd = getLabsIndexJsonLd(locale)
  return <main id="main-content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <LabsSection locale={locale} standalone />
  </main>
}
