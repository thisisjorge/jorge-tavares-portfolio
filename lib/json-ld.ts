import type { Locale } from '@/lib/i18n'
import { htmlLang } from '@/lib/i18n'
import { getContent, site, type LabSlug } from '@/lib/site-content'

const LAST_MODIFIED = '2026-11-29T00:00:00-03:00'

export function getHomeJsonLd(locale: Locale) {
  const copy = getContent(locale)
  const pageUrl = `${site.url}/${locale}`
  const isPt = locale === 'pt'

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: `${site.url}/pt`,
        name: site.name,
        description: copy.meta.description,
        inLanguage: ['pt-BR', 'en'],
        publisher: { '@id': `${site.url}/#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${pageUrl}#profilepage`,
        url: pageUrl,
        name: copy.meta.title,
        description: copy.meta.description,
        inLanguage: htmlLang(locale),
        dateModified: LAST_MODIFIED,
        isPartOf: { '@id': `${site.url}/#website` },
        mainEntity: { '@id': `${site.url}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${site.url}/#person`,
        name: site.name,
        url: pageUrl,
        jobTitle: isPt
          ? 'Engenheiro de Software — Web, Automação e IA'
          : 'Software Engineer — Web, Automation and AI',
        description: copy.hero.description,
        email: `mailto:${site.contact.email}`,
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Universidade Tiradentes - Unit',
        },
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'AI Engineer for Developers Associate',
            credentialCategory: 'certification',
            recognizedBy: { '@type': 'Organization', name: 'DataCamp' },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'Micro1 Certified Talent — AI Interview Certification',
            credentialCategory: 'certification',
            recognizedBy: { '@type': 'Organization', name: 'micro1' },
          },
        ],
        knowsAbout: [
          'Next.js',
          'TypeScript',
          'React',
          'Python',
          'PostgreSQL',
          'Supabase',
          'Docker',
          'n8n',
          'Workflow Automation',
          'Applied Artificial Intelligence',
          'AI Agents',
          'REST APIs',
          'Cloud Infrastructure',
        ],
        sameAs: [
          site.contact.github,
          site.contact.linkedin,
          'https://l3velup.dev/',
        ],
        makesOffer: copy.capabilities.map(capability => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: capability.title,
            description: capability.items.join(', '),
          },
        })),
      },
    ],
  }
}

export function getLabsIndexJsonLd(locale: Locale) {
  const copy = getContent(locale)
  const pageUrl = `${site.url}/${locale}/labs`
  const isPt = locale === 'pt'

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isPt ? 'Início' : 'Home',
            item: `${site.url}/${locale}`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Labs',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#collection`,
        url: pageUrl,
        name: `${copy.meta.labsTitle} | ${site.name}`,
        description: copy.labsSection.description,
        inLanguage: htmlLang(locale),
        isPartOf: { '@id': `${site.url}/#website` },
        author: { '@id': `${site.url}/#person` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: copy.labs.map((lab, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: lab.name,
            description: lab.description,
            url: `${site.url}/${locale}/labs/${lab.slug}`,
          })),
        },
      },
    ],
  }
}

export function getLabDetailJsonLd(locale: Locale, slug: LabSlug) {
  const copy = getContent(locale)
  const lab = copy.labs.find(item => item.slug === slug)
  if (!lab) return null
  const pageUrl = `${site.url}/${locale}/labs/${lab.slug}`
  const isPt = locale === 'pt'

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isPt ? 'Início' : 'Home',
            item: `${site.url}/${locale}`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Labs',
            item: `${site.url}/${locale}/labs`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: lab.name,
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'WebApplication',
        '@id': `${pageUrl}#webapp`,
        name: `${lab.name} — ${site.name}`,
        url: pageUrl,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: htmlLang(locale),
        description: lab.description,
        author: { '@id': `${site.url}/#person` },
        isPartOf: { '@id': `${site.url}/#website` },
      },
    ],
  }
}
