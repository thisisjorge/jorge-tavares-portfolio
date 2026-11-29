import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { htmlLang, isLocale, locales, ogLocale } from '@/lib/i18n'
import { getContent, site } from '@/lib/site-content'
import '../globals.css'

const sans = Geist({ subsets: ['latin'], variable: '--font-geist' })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export function generateStaticParams() { return locales.map(locale => ({ locale })) }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const { meta } = getContent(locale)
  const path = `/${locale}`
  return {
    metadataBase: new URL(site.url),
    verification: { google: 'BjQctc6GI_scZXAzvjUUeMxICnttllO0Pe9My1Tnciw' },
    title: { default: meta.title, template: `%s | ${site.name}` },
    description: meta.description,
    alternates: { canonical: path, languages: { 'pt-BR': '/pt', en: '/en', 'x-default': '/pt' } },
    openGraph: { type: 'website', locale: ogLocale(locale), alternateLocale: locale === 'pt' ? ['en_US'] : ['pt_BR'], siteName: site.name, title: meta.ogTitle, description: meta.ogDescription, url: `${site.url}${path}`, images: [{ url: '/og-jorge-v3.png', width: 1200, height: 630, alt: meta.ogTitle }] },
    twitter: { card: 'summary_large_image', title: meta.ogTitle, description: meta.ogDescription, images: ['/og-jorge-v3.png'] },
    icons: { icon: [{ url: '/favicon.svg?v=5', type: 'image/svg+xml' }, { url: '/favicon-16x16.png?v=5', sizes: '16x16', type: 'image/png' }, { url: '/favicon-32x32.png?v=5', sizes: '32x32', type: 'image/png' }, { url: '/favicon-48x48.png?v=5', sizes: '48x48', type: 'image/png' }, { url: '/favicon-96x96.png?v=5', sizes: '96x96', type: 'image/png' }, { url: '/favicon-192x192.png?v=5', sizes: '192x192', type: 'image/png' }, { url: '/favicon-512x512.png?v=5', sizes: '512x512', type: 'image/png' }], shortcut: [{ url: '/favicon.ico?v=5' }], apple: [{ url: '/apple-touch-icon.png?v=5', sizes: '180x180', type: 'image/png' }] },
  }
}

export const viewport: Viewport = { themeColor: '#18181b', colorScheme: 'dark', width: 'device-width', initialScale: 1 }

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return <html lang={htmlLang(locale)} data-scroll-behavior="smooth" className={`${sans.variable} ${mono.variable} dark`}><body><a href="#main-content" className="skip-link">{locale === 'pt' ? 'Pular para o conteúdo' : 'Skip to content'}</a><SiteHeader locale={locale} />{children}<SiteFooter locale={locale} /></body></html>
}
