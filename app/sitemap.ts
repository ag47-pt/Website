import { MetadataRoute } from 'next'
import { services } from '@/data/services'
import { PUBLIC_PRESENTATIONS } from '@/app/labs/liveskills/lib/registry'

export default function sitemap(): MetadataRoute.Sitemap {
  const servicePages = services.map((s) => ({
    url: `https://www.ag47.pt/servicos/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const liveSkillPages = PUBLIC_PRESENTATIONS.map((presentation) => ({
    url: `https://www.ag47.pt/labs/liveskills/${presentation.slug}`,
    lastModified: new Date(presentation.metadata.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [
    {
      url: 'https://www.ag47.pt',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://www.ag47.pt/servicos',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://www.ag47.pt/eco/evopro',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: 'https://www.ag47.pt/eco/alt-radar',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: 'https://www.ag47.pt/labs/liveskills',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.ag47.pt/desenvolvimento-web-lisboa',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://www.ag47.pt/servicos/planos',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...liveSkillPages,
    ...servicePages,
  ]
}
