import { MetadataRoute } from 'next'
import { getSitemapPages } from '@/lib/data'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://handa-elektrotechnik.de'
  const pages = getSitemapPages()

  return pages.map(page => ({
    url: `${baseUrl}${page.url}`,
    lastModified: page.lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }))
}