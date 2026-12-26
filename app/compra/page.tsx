import type { Metadata } from 'next'
import Checkout from '../components/compra/Checkout'

export const metadata: Metadata = {
  title: 'Datos de envío',
  robots: { index: false },
}

export default function CompraPage() {
  return <Checkout />
}
