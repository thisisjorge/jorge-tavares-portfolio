'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ArrowUpRight, Command, Menu, Search, X } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { localeCookie, type Locale } from '@/lib/i18n'
import { getContent, site } from '@/lib/site-content'

type NavigationCommand = { label: string; href: string; isDownload?: boolean }

export function SiteHeader({ locale }: { locale: Locale }) {
  const copy = getContent(locale)
  const [menu, setMenu] = useState(false)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const mobileNav = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const commandButton = useRef<HTMLButtonElement>(null)
  const commandWasOpen = useRef(false)
  const router = useRouter()
  const pathname = usePathname()
  const homePath = `/${locale}`
  const portfolioPath = `/${locale}/portfolio`
  const portfolioLabel = locale === 'pt' ? 'Portfólio' : 'Portfolio'
  const hashNav = copy.navigation.map(item => ({ label: item.label, href: `${homePath}#${item.hash}` }))
  const navigation = [
    hashNav[0],
    { label: portfolioLabel, href: portfolioPath },
    ...hashNav.slice(1),
  ]
  const suffix = locale === 'pt' ? '' : '-en'
  const commands: NavigationCommand[] = [...navigation, { label: copy.header.cvAts, href: `/jorge-tavares-cv-ats${suffix}.pdf`, isDownload: true }, { label: copy.header.cvVisual, href: `/jorge-tavares-cv-visual${suffix}.pdf`, isDownload: true }, { label: 'GitHub', href: site.contact.github }, { label: 'LinkedIn', href: site.contact.linkedin }].filter(item => item.label.toLocaleLowerCase(locale === 'pt' ? 'pt-BR' : 'en').includes(query.toLocaleLowerCase(locale === 'pt' ? 'pt-BR' : 'en')))

  function handleLogoClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (pathname === homePath) { event.preventDefault(); window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }) }
  }
  function handleNavClick(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (href.startsWith(`${homePath}#`) && pathname === homePath) { event.preventDefault(); document.getElementById(href.split('#')[1])?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' }) }
    setMenu(false)
  }
  function localeHref(next: Locale) {
    return /^\/(pt|en)(?=\/|$)/.test(pathname) ? pathname.replace(/^\/(pt|en)(?=\/|$)/, `/${next}`) : `/${next}`
  }
  function persistLocale(next: Locale) {
    document.cookie = `${localeCookie}=${next}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`
  }
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    const onKey = (event: KeyboardEvent) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setOpen(current => !current); setQuery(''); setSelected(0) } if (event.key === 'Escape' && mobileNav.current) { setMenu(false); menuButton.current?.focus() } }
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey) }
  }, [])
  useEffect(() => { if (!menu) return; const frame = requestAnimationFrame(() => mobileNav.current?.querySelector<HTMLAnchorElement>('a')?.focus()); return () => cancelAnimationFrame(frame) }, [menu])
  useEffect(() => { let frame = 0; if (commandWasOpen.current && !open) frame = requestAnimationFrame(() => commandButton.current?.focus()); commandWasOpen.current = open; return () => cancelAnimationFrame(frame) }, [open])
  function navigate(href: string) { setOpen(false); setMenu(false); if (href.startsWith('https://')) window.open(href, '_blank', 'noopener,noreferrer'); else router.push(href) }

  return <>
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menu ? ' menu-open' : ''}`}>
      <div className="container header-inner">
        <Link href={homePath} onClick={handleLogoClick} className="wordmark" aria-label={copy.header.home}>jorge<span className="accent">.</span><span className="wordmark-surname">tavares</span><span className="wordmark-slash">/</span></Link>
        <nav className="desktop-nav" aria-label={copy.header.primary}>{navigation.slice(1).map(item => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined} className={pathname === item.href ? 'is-active' : undefined} onClick={(event) => handleNavClick(event, item.href)}>{item.label}{item.label === 'Labs' && <span className="nav-dot" />}</Link>)}</nav>
        <div className="header-tools"><div className="language-switch" aria-label="Language"><Link href={localeHref('pt')} hrefLang="pt-BR" onClick={() => persistLocale('pt')} aria-current={locale === 'pt' ? 'page' : undefined}>PT</Link><span aria-hidden="true">|</span><Link href={localeHref('en')} hrefLang="en" onClick={() => persistLocale('en')} aria-current={locale === 'en' ? 'page' : undefined}>EN</Link></div><button ref={commandButton} className="command-trigger" onClick={() => { setOpen(true); setQuery(''); setSelected(0) }} aria-label={copy.header.commands} aria-haspopup="dialog"><Command size={13} aria-hidden="true" /><span>K</span></button><button ref={menuButton} className="menu-toggle" onClick={() => setMenu(current => !current)} aria-expanded={menu} aria-controls="mobile-nav" aria-label={menu ? copy.header.close : copy.header.open}>{menu ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}<span>{copy.header.menu}</span></button></div>
      </div>
      {menu && <nav ref={mobileNav} id="mobile-nav" className="mobile-nav" aria-label={copy.header.mobile}>{navigation.map(item => <Link key={item.href} href={item.href} onClick={(event) => handleNavClick(event, item.href)}>{item.label}<ArrowUpRight size={15} aria-hidden="true" /></Link>)}<a href={site.contact.github} target="_blank" rel="noopener noreferrer" onClick={() => setMenu(false)}>GitHub<ArrowUpRight size={15} aria-hidden="true" /></a><a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer" onClick={() => setMenu(false)}>LinkedIn<ArrowUpRight size={15} aria-hidden="true" /></a></nav>}
    </header>
    <Dialog open={open} onOpenChange={setOpen}><DialogContent showCloseButton={false} className="sm:max-w-lg"><DialogHeader><DialogTitle>{copy.header.dialogTitle}</DialogTitle><DialogDescription>{copy.header.dialogDescription}</DialogDescription></DialogHeader><div className="command-search"><Search size={18} aria-hidden="true" /><input autoFocus aria-label={copy.header.search} role="combobox" aria-expanded="true" aria-controls="command-results" aria-activedescendant={commands.length ? `command-${selected}` : undefined} value={query} placeholder={copy.header.placeholder} onChange={event => { setQuery(event.target.value); setSelected(0) }} onKeyDown={event => { if (event.nativeEvent.isComposing || event.keyCode === 229) return; if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); setSelected(value => (value + (event.key === 'ArrowDown' ? 1 : -1) + commands.length) % Math.max(1, commands.length)) } if (event.key === 'Enter' && commands[selected]) { event.preventDefault(); if (commands[selected].isDownload) { window.open(commands[selected].href, '_blank'); setOpen(false) } else navigate(commands[selected].href) } }} /><kbd>esc</kbd></div><div id="command-results" role="listbox" aria-label={copy.header.pages} className="command-results">{commands.map((item, index) => <button id={`command-${index}`} role="option" aria-selected={selected === index} key={item.href} onMouseEnter={() => setSelected(index)} onClick={() => { if (item.isDownload) { window.open(item.href, '_blank'); setOpen(false) } else navigate(item.href) }}>{item.label}<ArrowUpRight size={16} aria-hidden="true" /></button>)}{!commands.length && <p>{copy.header.empty}</p>}</div><button className="text-button" onClick={() => setOpen(false)}>{copy.header.closeCommands}</button></DialogContent></Dialog>
  </>
}
