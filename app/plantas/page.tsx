import type { Metadata } from 'next'
import { Suspense } from 'react'
import Catalogo from '../components/catalogo/Catalogo'

export const metadata: Metadata = {
  title: 'Todas las plantas',
  description: 'Filtrá por luz, cuidado, mascotas, tamaño y sensación. Cada planta llega con maceta y su ficha de cuidado.',
}

export default function PlantasPage() {
  return (
    <Suspense fallback={<div className="container section">Cargando plantas…</div>}>
      <Catalogo />
    </Suspense>
  )
}
