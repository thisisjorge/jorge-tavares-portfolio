import type { MetadataRoute } from 'next'
import { labs, siteConfig } from '@/lib/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteConfig.url, changeFrequency: 'monthly', priority: 1 }, { url: `${siteConfig.url}/labs`, changeFrequency: 'monthly', priority: 0.8 }, ...labs.map(lab => ({ url: `${siteConfig.url}/labs/${lab.slug}`, changeFrequency: 'monthly' as const, priority: 0.7 }))]
}
