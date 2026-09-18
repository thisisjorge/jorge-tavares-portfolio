import type { MetadataRoute } from 'next'
import { locales } from '@/lib/i18n'
import { getContent, site } from '@/lib/site-content'

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap(locale => {
    const alternates = { languages: { 'pt-BR': `${site.url}/pt`, en: `${site.url}/en` } }
    return [
      { url: `${site.url}/${locale}`, changeFrequency: 'monthly' as const, priority: 1, alternates },
      { url: `${site.url}/${locale}/labs`, changeFrequency: 'monthly' as const, priority: 0.8, alternates: { languages: { 'pt-BR': `${site.url}/pt/labs`, en: `${site.url}/en/labs` } } },
      ...getContent(locale).labs.map(lab => ({ url: `${site.url}/${locale}/labs/${lab.slug}`, changeFrequency: 'monthly' as const, priority: 0.7, alternates: { languages: { 'pt-BR': `${site.url}/pt/labs/${lab.slug}`, en: `${site.url}/en/labs/${lab.slug}` } } })),
    ]
  })
}
