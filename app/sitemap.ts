import type { MetadataRoute } from 'next'
import { plantaSlug, plantas } from './lib/catalogo'

const base = 'https://viverodigital-herbaria.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, priority: 1 },
    { url: `${base}/plantas`, priority: 0.9 },
    { url: `${base}/encontra-tu-planta`, priority: 0.9 },
    ...plantas.map((p) => ({ url: `${base}/plantas/${plantaSlug(p)}`, priority: 0.7 })),
  ]
}
