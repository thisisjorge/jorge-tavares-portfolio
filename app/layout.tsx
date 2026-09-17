import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { siteConfig } from '@/lib/site-config'
import './globals.css'

const sans = Geist({ subsets: ['latin'], variable: '--font-geist' })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: 'Jorge Tavares — Web, automação e IA', template: '%s — Jorge Tavares' },
  description: siteConfig.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: siteConfig.name,
    title: 'Jorge Tavares — Interfaces claras. Sistemas conectados.',
    description: 'Construo aplicações web e automações que conectam ferramentas, dados e IA. Da interface que você usa ao processo que acontece por trás.',
    url: siteConfig.url,
    images: [{ url: '/og-jorge-v3.png', width: 1200, height: 630, alt: 'Jorge Tavares — Interfaces claras. Sistemas conectados.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jorge Tavares — Interfaces claras. Sistemas conectados.',
    description: 'Construo aplicações web e automações que conectam ferramentas, dados e IA. Da interface que você usa ao processo que acontece por trás.',
    images: ['/og-jorge-v3.png'],
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png?v=4', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png?v=4', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png?v=4', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png?v=4', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png?v=4', sizes: '192x192', type: 'image/png' },
      { url: '/favicon-512x512.png?v=4', sizes: '512x512', type: 'image/png' },
      { url: '/favicon.svg?v=4', type: 'image/svg+xml' }
    ],
    apple: [
      { url: '/apple-touch-icon.png?v=4', sizes: '180x180', type: 'image/png' }
    ]
  },
}

export const viewport: Viewport = { themeColor: '#18181b', colorScheme: 'dark', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" data-scroll-behavior="smooth" className={`${sans.variable} ${mono.variable} dark`}><body><a href="#main-content" className="skip-link">Pular para o conteúdo</a><SiteHeader />{children}<SiteFooter /></body></html>
}
