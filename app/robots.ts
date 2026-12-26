import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/compra'] },
    sitemap: 'https://viverodigital-herbaria.vercel.app/sitemap.xml',
  }
}
