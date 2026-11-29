import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { SelectedWork } from '@/components/selected-work'
import { LabsSection } from '@/components/labs-section'
import { AboutSection, CapabilitiesSection, ContactSection } from '@/components/portfolio-sections'
import { isLocale } from '@/lib/i18n'
import { getHomeJsonLd } from '@/lib/json-ld'
import { getContent } from '@/lib/site-content'

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const { hero, labs } = getContent(locale)
  const jsonLd = getHomeJsonLd(locale)
  return <main id="main-content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <section id="home" className="hero container" aria-labelledby="intro-title">
      <p className="eyebrow hero-intro">{hero.eyebrow}</p>
      <div className="hero-route" aria-hidden="true"><svg viewBox="0 0 620 210" preserveAspectRatio="none"><path id="hero-route-path" className="hero-route-rail" d="M8 42 H188 C222 42 222 104 256 104 H396 C430 104 430 168 464 168 H612" /><circle cx="8" cy="42" r="4" /><circle cx="256" cy="104" r="4" /><circle cx="464" cy="168" r="4" /><circle cx="612" cy="168" r="4" /><circle className="hero-route-pulse" r="4.5"><animateMotion dur="8s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1;1" keyTimes="0;0.75;1"><mpath href="#hero-route-path" /></animateMotion><animate attributeName="opacity" dur="8s" repeatCount="indefinite" values="0;1;1;0;0" keyTimes="0;0.03;0.75;0.8;1" /></circle></svg></div>
      <div className="hero-main">
        <div className="hero-copy"><h1 id="intro-title">{hero.title}<br /><span>{hero.accent}</span></h1><p>{hero.description}</p><div className="hero-actions"><Link href={`/${locale}#work`} className="action action-primary">{hero.projects}</Link><Link href={`/${locale}#labs`} className="action action-secondary">{hero.lab}</Link></div></div>
        <aside className="hero-index" aria-label={hero.asideLabel}><span className="eyebrow">{hero.notebook}</span><p>{hero.notebookText}</p>{labs.map((lab, index) => <Link key={lab.slug} href={`/${locale}/labs/${lab.slug}`}><span className="index-number">{lab.number}</span><span>{hero.featured[index]}</span><ArrowUpRight size={18} aria-hidden="true" /></Link>)}</aside>
      </div>
      <div className="hero-foot"><span>{hero.stack}</span><a href="#work">{hero.selected} <ArrowDown size={17} aria-hidden="true" /></a></div>
    </section>
    <SelectedWork locale={locale} /><LabsSection locale={locale} /><CapabilitiesSection locale={locale} /><AboutSection locale={locale} /><ContactSection locale={locale} />
  </main>
}
