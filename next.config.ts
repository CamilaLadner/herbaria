import type { NextConfig } from 'next'

// Las páginas viejas llevan al catálogo con el filtro equivalente.
const viejas: Record<string, string> = {
  'nuestros-productos': '/plantas',
  'por-ambiente': '/plantas',
  'por-nivel-de-cuidado': '/plantas?cuidado=muy-facil',
  'por-luz': '/plantas',
  'por-uso-funcion': '/plantas',
  'por-sensacion-emocion': '/plantas?sensacion=calma',
  'por-tamano': '/plantas',
  'pet-friendly': '/plantas?mascotas=apta',
}

const nextConfig: NextConfig = {
  images: {
    // Next entrega las fotos en AVIF/WebP y en varios tamaños
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return Object.entries(viejas).map(([source, destination]) => ({
      source: `/${source}`,
      destination,
      permanent: true,
    }))
  },
}

export default nextConfig
