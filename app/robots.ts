import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/date', '/laura'],
      },
    ],
    sitemap: 'https://www.ag47.pt/sitemap.xml',
    host: 'https://www.ag47.pt',
  }
}
