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
  openGraph: { type: 'website', locale: 'pt_BR', siteName: siteConfig.name, title: 'Jorge Tavares — Sistemas conectados', description: siteConfig.description, url: siteConfig.url },
  twitter: { card: 'summary_large_image', title: 'Jorge Tavares — Sistemas conectados', description: siteConfig.description },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon-512x512.png', sizes: '512x512', type: 'image/png' }
    ],
    apple: [
      { url: '/favicon-180x180.png', sizes: '180x180', type: 'image/png' }
    ]
  },
}

export const viewport: Viewport = { themeColor: '#111312', colorScheme: 'dark', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" className={`${sans.variable} ${mono.variable} dark`}><body><a href="#main-content" className="skip-link">Pular para o conteúdo</a><SiteHeader />{children}<SiteFooter /></body></html>
}
