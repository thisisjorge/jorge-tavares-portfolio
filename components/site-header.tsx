'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ArrowUpRight, Command, Menu, Search, X } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { navigation, siteConfig } from '@/lib/site-config'

type NavigationCommand = { label: string; href: string; isDownload?: boolean }

export function SiteHeader() {
  const [menu, setMenu] = useState(false)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const [isMac, setIsMac] = useState<boolean | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const list = useRef<HTMLDivElement>(null)
  const mobileNav = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const commandButton = useRef<HTMLButtonElement>(null)
  const commandWasOpen = useRef(false)
  const router = useRouter()
  const pathname = usePathname()
  const commands: NavigationCommand[] = [...navigation, { label: 'Baixar CV ATS', href: '/jorge-tavares-cv-ats.pdf', isDownload: true }, { label: 'Baixar CV visual', href: '/jorge-tavares-cv-visual.pdf', isDownload: true }, ...Object.entries({ GitHub: siteConfig.contact.github, LinkedIn: siteConfig.contact.linkedin }).filter(([, href]) => href).map(([label, href]) => ({ label, href }))].filter(item => item.label.toLocaleLowerCase('pt').includes(query.toLocaleLowerCase('pt')))

  function handleLogoClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (pathname === '/') {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    }
  }

  function handleNavClick(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (href.startsWith('/#') && pathname === '/') {
      event.preventDefault()
      document.getElementById(href.substring(2))?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })
    }
    setMenu(false)
  }

  useEffect(() => {
    setIsMac(navigator.userAgent.toUpperCase().includes('MAC'))
    const onScroll = () => setScrolled(window.scrollY > 18)
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setOpen(current => !current); setQuery(''); setSelected(0) }
      if (event.key === 'Escape' && mobileNav.current) { setMenu(false); menuButton.current?.focus() }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey) }
  }, [])

  useEffect(() => {
    if (!menu) return
    const frame = requestAnimationFrame(() => mobileNav.current?.querySelector<HTMLAnchorElement>('a')?.focus())
    return () => cancelAnimationFrame(frame)
  }, [menu])

  useEffect(() => {
    let frame = 0
    if (commandWasOpen.current && !open) frame = requestAnimationFrame(() => commandButton.current?.focus())
    commandWasOpen.current = open
    return () => cancelAnimationFrame(frame)
  }, [open])

  function navigate(href: string) {
    setOpen(false); setMenu(false)
    if (href.startsWith('https://')) window.open(href, '_blank', 'noopener,noreferrer')
    else router.push(href)
  }

  return <>
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menu ? ' menu-open' : ''}`}>
      <div className="container header-inner">
        <Link href="/" onClick={handleLogoClick} className="wordmark" aria-label="Jorge Tavares, início">jorge<span className="accent">.</span><span className="wordmark-surname">tavares</span><span className="wordmark-slash">/</span></Link>
        <nav className="desktop-nav" aria-label="Navegação principal">{navigation.slice(1).map(item => <Link key={item.href} href={item.href} onClick={(event) => handleNavClick(event, item.href)}>{item.label}{item.label === 'Labs' && <span className="nav-dot" />}</Link>)}</nav>
        <div className="header-tools"><button ref={commandButton} className="command-trigger" onClick={() => { setOpen(true); setQuery(''); setSelected(0) }} aria-label="Abrir comandos, Control ou Command K" aria-haspopup="dialog">{isMac ? <><Command size={13} aria-hidden="true" /><span>K</span></> : <span>Ctrl K</span>}</button><button ref={menuButton} className="menu-toggle" onClick={() => setMenu(current => !current)} aria-expanded={menu} aria-controls="mobile-nav" aria-label={menu ? 'Fechar menu' : 'Abrir menu'}>{menu ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}<span>Menu</span></button></div>
      </div>
      {menu && <nav ref={mobileNav} id="mobile-nav" className="mobile-nav" aria-label="Navegação móvel">{navigation.map(item => <Link key={item.href} href={item.href} onClick={(event) => handleNavClick(event, item.href)}>{item.label}<ArrowUpRight size={15} aria-hidden="true" /></Link>)}<a href={siteConfig.contact.github!} target="_blank" rel="noopener noreferrer" onClick={() => setMenu(false)}>GitHub<ArrowUpRight size={15} aria-hidden="true" /></a><a href={siteConfig.contact.linkedin!} target="_blank" rel="noopener noreferrer" onClick={() => setMenu(false)}>LinkedIn<ArrowUpRight size={15} aria-hidden="true" /></a></nav>}
    </header>
    <Dialog open={open} onOpenChange={setOpen}><DialogContent showCloseButton={false} className="sm:max-w-lg"><DialogHeader><DialogTitle>Navegar pelo portfólio</DialogTitle><DialogDescription>Procure uma página ou use as setas e Enter.</DialogDescription></DialogHeader><div className="command-search"><Search size={18} aria-hidden="true" /><input autoFocus aria-label="Buscar página" role="combobox" aria-expanded="true" aria-controls="command-results" aria-activedescendant={commands.length ? `command-${selected}` : undefined} value={query} placeholder="Para onde vamos?" onChange={event => { setQuery(event.target.value); setSelected(0) }} onKeyDown={event => {
      if (event.nativeEvent.isComposing || event.keyCode === 229) return
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); setSelected(value => (value + (event.key === 'ArrowDown' ? 1 : -1) + commands.length) % Math.max(1, commands.length)) }
      if (event.key === 'Enter' && commands[selected]) { event.preventDefault(); if (commands[selected].isDownload) { window.open(commands[selected].href, '_blank'); setOpen(false) } else navigate(commands[selected].href) }
    }} /><kbd>esc</kbd></div><div id="command-results" role="listbox" aria-label="Páginas" ref={list} className="command-results">{commands.map((item, index) => <button id={`command-${index}`} role="option" aria-selected={selected === index} key={item.href} onMouseEnter={() => setSelected(index)} onClick={() => { if (item.isDownload) { window.open(item.href, '_blank'); setOpen(false) } else navigate(item.href) }}>{item.label}<ArrowUpRight size={16} aria-hidden="true" /></button>)}{!commands.length && <p>Nenhuma página encontrada.</p>}</div><button className="text-button" onClick={() => setOpen(false)}>Fechar comandos</button></DialogContent></Dialog>
  </>
}
