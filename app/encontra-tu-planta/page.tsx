import type { Metadata } from 'next'
import Test from '../components/test/Test'

export const metadata: Metadata = {
  title: 'Encontrá tu planta',
  description: '5 preguntas sobre tu luz, tu tiempo y tus mascotas. Te recomendamos 3 plantas y te contamos por qué.',
}

export default function EncontraTuPlantaPage() {
  return <Test />
}
