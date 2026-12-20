
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://swaramkal.github.io/',
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
