'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUp } from 'lucide-react'

export function SiteFooter() {
  const pathname = usePathname()
  function handleTopClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    }
  }
  return <footer className="site-footer container"><p>© {new Date().getFullYear()} Jorge Tavares</p><span className="footer-note">Construindo e conectando.</span><Link href="/" onClick={handleTopClick}>Voltar ao topo <ArrowUp size={16} aria-hidden="true" /></Link></footer>
}
