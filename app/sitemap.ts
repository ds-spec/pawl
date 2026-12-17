import type { MetadataRoute } from 'next'
import { META } from '@/components/site/content'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/privacy', '/terms'].map((path) => ({ url: `${META.url}${path}`, lastModified: new Date() }))
}
