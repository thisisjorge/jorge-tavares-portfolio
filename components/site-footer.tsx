'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUp } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { getContent } from '@/lib/site-content'

export function SiteFooter({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const copy = getContent(locale).footer
  const homePath = `/${locale}`
  function handleTopClick(event: React.MouseEvent<HTMLAnchorElement>) { if (pathname === homePath) { event.preventDefault(); window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }) } }
  return <footer className="site-footer container"><p>© {new Date().getFullYear()} Jorge Tavares</p><span className="footer-note">{copy.note}</span><Link href={homePath} onClick={handleTopClick}>{copy.top} <ArrowUp size={16} aria-hidden="true" /></Link></footer>
}
