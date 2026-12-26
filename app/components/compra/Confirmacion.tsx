'use client'

import { useClientValue } from '../../lib/useClientValue'
import Link from 'next/link'
import { formatPrice } from '../../lib/catalogo'

type Pedido = { numero: number; nombre: string; total: number; entrega: 'domicilio' | 'retiro' }

const pasos = [
  { n: '01', t: 'Hoy', d: 'Elegimos tus plantas y las preparamos.' },
  { n: '02', t: 'En 48 horas', d: 'Llegan con maceta y su ficha de cuidado.' },
  { n: '03', t: 'Al recibirlas', d: 'Seguí la ficha. Si tenés dudas, escribinos.' },
]

export default function Confirmacion() {
  const raw = useClientValue(() => sessionStorage.getItem('herbaria-pedido'), null)
  const pedido: Pedido | null = raw ? JSON.parse(raw) : null

  return (
    <section className="section">
      <div className="container stack" style={{ '--stack-gap': '2rem', maxWidth: '960px' } as React.CSSProperties}>
        <ol className="mono" aria-label="Pasos de la compra" style={{ display: 'flex', gap: '1.5rem', listStyle: 'none', padding: 0 }}>
          <li>1. Envío</li>
          <li>2. Pago</li>
          <li aria-current="step">
            <strong>3. Listo</strong>
          </li>
        </ol>
        {pedido && <p className="eyebrow">Pedido N.º {pedido.numero}</p>}
        <h1 className="h1">
          {pedido ? `Listo, ${pedido.nombre}. Tus plantas ya se están preparando` : 'Tus plantas ya se están preparando'}
        </h1>
        {pedido && (
          <p className="lead">
            Total {formatPrice(pedido.total)} · {pedido.entrega === 'domicilio' ? 'Envío a domicilio' : 'Retiro en punto de entrega'}
          </p>
        )}
        <ol className="grid grid--stack-mobile" style={{ '--cols': 3, listStyle: 'none', padding: 0, margin: 0 } as React.CSSProperties}>
          {pasos.map((p) => (
            <li key={p.n} className="panel stack" style={{ '--stack-gap': '0.375rem' } as React.CSSProperties}>
              <span className="mono" aria-hidden="true">
                {p.n}
              </span>
              <h2 className="h3">{p.t}</h2>
              <p className="muted">{p.d}</p>
            </li>
          ))}
        </ol>
        <div className="btnRow btnRow--stack-mobile">
          <Link href="/#guia" className="btn">
            Ver la guía de cuidados
          </Link>
          <Link href="/plantas" className="btn btn--secondary">
            Volver a la tienda
          </Link>
        </div>
        <p className="fieldHint">Proyecto conceptual: este pedido no es real.</p>
      </div>
    </section>
  )
}
