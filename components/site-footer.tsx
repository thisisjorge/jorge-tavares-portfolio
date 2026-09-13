'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'

export function SiteFooter() {
  const pathname = usePathname()

  function handleTopClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return <footer className="site-footer container"><p>© {new Date().getFullYear()} Jorge Tavares</p><div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>{siteConfig.contact.github && <a href={siteConfig.contact.github} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: '#95a185', textDecoration: 'none' }}>GITHUB <ArrowUpRight size={12}/></a>}{siteConfig.contact.linkedin && <a href={siteConfig.contact.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: '#95a185', textDecoration: 'none' }}>LINKEDIN <ArrowUpRight size={12}/></a>}</div><span className="footer-note">FEITO PARA CONECTAR IDEIAS E SISTEMAS.</span><Link href="/" onClick={handleTopClick}>Voltar ao topo <ArrowUp size={14} /></Link></footer>
}
