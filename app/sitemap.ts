import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/about', '/contact'].map((path) => ({ url: `${SITE.url}${path}` }))
}
