import type { Metadata } from 'next'
import Confirmacion from '../../components/compra/Confirmacion'

export const metadata: Metadata = {
  title: 'Pedido confirmado',
  robots: { index: false },
}

export default function ConfirmacionPage() {
  return <Confirmacion />
}
