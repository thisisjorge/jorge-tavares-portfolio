import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PortfolioShowcase } from '@/components/portfolio-showcase'
import { isLocale, locales, ogLocale } from '@/lib/i18n'
import { getPortfolioCopy } from '@/lib/portfolio-showcase'
import { site } from '@/lib/site-content'

export function generateStaticParams() {
  return locales.map(locale => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const copy = getPortfolioCopy(locale)
  const path = `/${locale}/portfolio`

  return {
    title: copy.meta.title,
    description: copy.meta.description,
    alternates: {
      canonical: path,
      languages: {
        'pt-BR': '/pt/portfolio',
        en: '/en/portfolio',
        'x-default': '/pt/portfolio',
      },
    },
    openGraph: {
      type: 'website',
      locale: ogLocale(locale),
      alternateLocale: locale === 'pt' ? ['en_US'] : ['pt_BR'],
      siteName: site.name,
      title: `${copy.meta.title} | ${site.name}`,
      description: copy.meta.description,
      url: `${site.url}${path}`,
      images: [
        {
          url: '/og-jorge-v3.png',
          width: 1200,
          height: 630,
          alt: copy.meta.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${copy.meta.title} | ${site.name}`,
      description: copy.meta.description,
      images: ['/og-jorge-v3.png'],
    },
  }
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return <PortfolioShowcase locale={locale} />
}
