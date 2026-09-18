import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LabsSection } from '@/components/labs-section'
import { isLocale } from '@/lib/i18n'
import { getContent } from '@/lib/site-content'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const { meta, labsSection } = getContent(locale)
  return { title: meta.labsTitle, description: labsSection.description, alternates: { canonical: `/${locale}/labs`, languages: { 'pt-BR': '/pt/labs', en: '/en/labs' } } }
}
export default async function LabsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return <main id="main-content"><LabsSection locale={locale} standalone /></main>
}
