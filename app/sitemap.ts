import type { MetadataRoute } from 'next'
import { locales } from '@/lib/i18n'
import { getContent, site } from '@/lib/site-content'

const LAST_MODIFIED = new Date('2026-11-29')

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap(locale => {
    const homeAlternates = {
      languages: {
        'pt-BR': `${site.url}/pt`,
        en: `${site.url}/en`,
        'x-default': `${site.url}/pt`,
      },
    }
    const labsAlternates = {
      languages: {
        'pt-BR': `${site.url}/pt/labs`,
        en: `${site.url}/en/labs`,
        'x-default': `${site.url}/pt/labs`,
      },
    }
    const portfolioAlternates = {
      languages: {
        'pt-BR': `${site.url}/pt/portfolio`,
        en: `${site.url}/en/portfolio`,
        'x-default': `${site.url}/pt/portfolio`,
      },
    }
    return [
      {
        url: `${site.url}/${locale}`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'monthly' as const,
        priority: 1,
        alternates: homeAlternates,
      },
      {
        url: `${site.url}/${locale}/portfolio`,
        lastModified: new Date('2026-12-11'),
        changeFrequency: 'monthly' as const,
        priority: 0.9,
        alternates: portfolioAlternates,
      },
      {
        url: `${site.url}/${locale}/labs`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
        alternates: labsAlternates,
      },
      ...getContent(locale).labs.map(lab => ({
        url: `${site.url}/${locale}/labs/${lab.slug}`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
        alternates: {
          languages: {
            'pt-BR': `${site.url}/pt/labs/${lab.slug}`,
            en: `${site.url}/en/labs/${lab.slug}`,
            'x-default': `${site.url}/pt/labs/${lab.slug}`,
          },
        },
      })),
    ]
  })
}
