'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Gauge,
  Layers,
  Lock,
  Mail,
  Network,
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { Locale } from '@/lib/i18n'
import {
  getPortfolioCopy,
  type PortfolioCategory,
  type PortfolioFilter,
  type PortfolioProject,
} from '@/lib/portfolio-showcase'
import { site } from '@/lib/site-content'

const FILTER_ORDER: readonly PortfolioFilter[] = ['all', '3d', 'landing', 'systems']

export function PortfolioShowcase({ locale }: { locale: Locale }) {
  const copy = getPortfolioCopy(locale)
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('all')
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null)

  const cvSuffix = locale === 'pt' ? '' : '-en'
  const homePath = `/${locale}`
  const labsPath = `/${locale}/labs`

  const counts = useMemo(() => {
    return {
      all: copy.projects.length,
      '3d': copy.projects.filter(p => p.categories.includes('3d')).length,
      landing: copy.projects.filter(p => p.categories.includes('landing')).length,
      systems: copy.projects.filter(p => p.categories.includes('systems')).length,
    }
  }, [copy.projects])

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return copy.projects
    return copy.projects.filter(project => project.categories.includes(activeFilter))
  }, [activeFilter, copy.projects])

  function categoryLabel(category: PortfolioCategory) {
    return copy.filters[category]
  }

  return (
    <main id="main-content" className="portfolio-page">
      {/* Hero */}
      <section className="portfolio-hero container" aria-labelledby="portfolio-hero-title">
        <Link href={homePath} className="breadcrumb">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{copy.breadcrumb}</span>
        </Link>

        <div className="portfolio-hero-grid">
          <div className="portfolio-hero-copy">
            <p className="eyebrow portfolio-eyebrow">{copy.hero.eyebrow}</p>
            <h1 id="portfolio-hero-title">
              {copy.hero.title} <span>{copy.hero.accent}</span>
            </h1>
            <p className="portfolio-hero-description">{copy.hero.description}</p>

            <div className="hero-actions">
              <a
                href={`mailto:${site.contact.email}`}
                className="action action-primary"
              >
                <Mail size={16} aria-hidden="true" />
                <span>{copy.hero.ctaContact}</span>
              </a>
              <a
                href={`/jorge-tavares-cv-ats${cvSuffix}.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="action action-secondary"
              >
                <Download size={16} aria-hidden="true" />
                <span>{copy.hero.ctaCvAts}</span>
              </a>
              <a
                href={`/jorge-tavares-cv-visual${cvSuffix}.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link portfolio-cv-link"
              >
                <span>{copy.hero.ctaCvVisual}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="portfolio-stats" aria-label={copy.hero.eyebrow}>
            {copy.hero.stats.map(stat => (
              <div key={stat.label} className="portfolio-stat-item">
                <strong className="portfolio-stat-value">{stat.value}</strong>
                <span className="portfolio-stat-label">{stat.label}</span>
              </div>
            ))}
          </aside>
        </div>

        {/* Category Filters */}
        <div
          className="portfolio-filters"
          role="group"
          aria-label={copy.filters.label}
        >
          {FILTER_ORDER.map(filterKey => {
            const isActive = activeFilter === filterKey
            return (
              <button
                key={filterKey}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filterKey)}
                className={`portfolio-filter-pill${isActive ? ' is-active' : ''}`}
              >
                <span>{copy.filters[filterKey]}</span>
                <span className="portfolio-filter-count">{counts[filterKey]}</span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="portfolio-grid-section container" aria-label={copy.meta.title}>
        <div className="portfolio-grid">
          {filteredProjects.map((project, index) => (
            <article key={project.id} className="portfolio-card">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-card-media"
                aria-label={`${project.title} — ${copy.card.liveCta} (${copy.card.openNewTab})`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={1440}
                  height={900}
                  loading={index < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <div className="portfolio-card-media-overlay">
                  <span className="portfolio-category-chip">
                    {categoryLabel(project.primaryCategory)}
                  </span>
                  <span className="portfolio-visibility-chip">
                    {project.repoUrl ? (
                      <>
                        <Code2 size={12} aria-hidden="true" />
                        <span>{copy.card.publicRepo}</span>
                      </>
                    ) : (
                      <>
                        <Layers size={12} aria-hidden="true" />
                        <span>{copy.card.privateCase}</span>
                      </>
                    )}
                  </span>
                </div>
              </a>

              <div className="portfolio-card-body">
                <div className="portfolio-card-header">
                  <p className="portfolio-card-domain">{project.domain}</p>
                  <h2>{project.title}</h2>
                  <p className="portfolio-card-subtitle">{project.subtitle}</p>
                </div>

                <p className="portfolio-card-summary">{project.summary}</p>

                <ul className="portfolio-badges" aria-label="Stack">
                  {project.badges.map(badge => (
                    <li key={badge}>{badge}</li>
                  ))}
                </ul>

                <div className="portfolio-card-actions">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-btn portfolio-btn-primary"
                  >
                    <span>{copy.card.liveCta}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>

                  {project.repoUrl ? (
                    <div className="portfolio-secondary-group">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="portfolio-btn portfolio-btn-secondary"
                      >
                        <Code2 size={15} aria-hidden="true" />
                        <span>{copy.card.codeCta}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="portfolio-btn-icon"
                        aria-label={`${copy.card.architectureCta} — ${project.title}`}
                        title={copy.card.architectureCta}
                      >
                        <Layers size={15} aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="portfolio-btn portfolio-btn-secondary"
                    >
                      <Layers size={15} aria-hidden="true" />
                      <span>{copy.card.architectureCta}</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Stack & Frontend Architecture */}
      <section className="section portfolio-stack-section" aria-labelledby="stack-heading">
        <div className="container">
          <div className="section-kicker">
            <span className="eyebrow">{copy.stackSection.kicker}</span>
            <span className="section-note">{copy.stackSection.note}</span>
          </div>

          <div className="section-heading">
            <h2 id="stack-heading">
              {copy.stackSection.title} <span>{copy.stackSection.accent}</span>
            </h2>
            <p>{copy.stackSection.description}</p>
          </div>

          <div className="portfolio-stack-grid">
            {copy.stackSection.pillars.map(pillar => (
              <div key={pillar.number} className="portfolio-stack-card">
                <span className="capability-number">{pillar.number}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
                <ul className="portfolio-badges">
                  {pillar.tags.map(tag => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="contact-section" aria-labelledby="portfolio-closing-title">
        <div className="container">
          <div className="section-kicker">
            <span className="eyebrow">{copy.closing.kicker}</span>
          </div>
          <div className="contact-main">
            <h2 id="portfolio-closing-title">{copy.closing.title}</h2>
            <div className="contact-invitation">
              <p>{copy.closing.description}</p>
              <a href={`mailto:${site.contact.email}`} className="contact-email">
                <span>{site.contact.email}</span>
                <ArrowUpRight size={22} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="contact-bottom">
            <div className="contact-links">
              <a href={site.contact.github} target="_blank" rel="noopener noreferrer">
                <span>GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer">
                <span>LinkedIn</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link href={labsPath}>
                <span>{copy.closing.secondaryCta}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <span>{site.url.replace('https://', '')}</span>
          </div>
        </div>
      </section>

      {/* Architecture & Technical Breakdown Modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={open => {
          if (!open) setSelectedProject(null)
        }}
      >
        <DialogContent className="portfolio-modal sm:max-w-2xl">
          {selectedProject && (
            <>
              <DialogHeader className="portfolio-modal-header">
                <span className="eyebrow">{copy.modal.eyebrow}</span>
                <DialogTitle className="portfolio-modal-title">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="portfolio-modal-subtitle">
                  {selectedProject.subtitle} · {selectedProject.domain}
                </DialogDescription>
              </DialogHeader>

              <div className="portfolio-modal-scroll">
                <ul className="portfolio-badges portfolio-modal-badges">
                  {selectedProject.badges.map(badge => (
                    <li key={badge}>{badge}</li>
                  ))}
                </ul>

                <div className="portfolio-modal-block">
                  <h3>
                    <Cpu size={15} aria-hidden="true" />
                    <span>{copy.modal.overviewLabel}</span>
                  </h3>
                  <p>{selectedProject.architecture.overview}</p>
                </div>

                <div className="portfolio-modal-block">
                  <h3>
                    <Layers size={15} aria-hidden="true" />
                    <span>{copy.modal.frontendLabel}</span>
                  </h3>
                  <ul className="portfolio-modal-list">
                    {selectedProject.architecture.frontendDecisions.map(item => (
                      <li key={item}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="portfolio-modal-columns">
                  <div className="portfolio-modal-block">
                    <h3>
                      <Network size={15} aria-hidden="true" />
                      <span>{copy.modal.apiLabel}</span>
                    </h3>
                    <p>{selectedProject.architecture.apiAndData}</p>
                  </div>

                  <div className="portfolio-modal-block">
                    <h3>
                      <Gauge size={15} aria-hidden="true" />
                      <span>{copy.modal.performanceLabel}</span>
                    </h3>
                    <p>{selectedProject.architecture.performance}</p>
                  </div>
                </div>

                <p className="portfolio-modal-note">
                  <Lock size={14} aria-hidden="true" />
                  <span>{selectedProject.architecture.visibilityNote}</span>
                </p>
              </div>

              <DialogFooter className="portfolio-modal-footer">
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-btn portfolio-btn-secondary"
                  >
                    <Code2 size={15} aria-hidden="true" />
                    <span>{copy.modal.openRepo}</span>
                  </a>
                )}
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portfolio-btn portfolio-btn-primary"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  <span>{copy.modal.openLive}</span>
                </a>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  )
}
