'use client'

import { useState } from 'react'
import { Planta } from '../../mockData/plantas'
import { useCart } from '../../context/CartContext'
import { formatPrice, macetas, type MacetaId } from '../../lib/catalogo'
import styles from './CompraProducto.module.css'

/** Maceta, cantidad y agregar. En mobile la barra de compra queda fija abajo. */
export default function CompraProducto({ planta }: { planta: Planta }) {
  const { addItem } = useCart()
  const [maceta, setMaceta] = useState<MacetaId>('blanca')
  const [cantidad, setCantidad] = useState(1)
  const extra = macetas.find((m) => m.id === maceta)?.extra ?? 0
  const total = (planta.precio + extra) * cantidad

  return (
    <div className="stack" style={{ '--stack-gap': '1.25rem' } as React.CSSProperties}>
      <fieldset className={styles.fieldset}>
        <legend>Maceta</legend>
        <div className="btnRow">
          {macetas.map((m) => (
            <label key={m.id} className={`chip ${maceta === m.id ? 'chip--on' : ''} ${styles.radio}`}>
              <input
                type="radio"
                name="maceta"
                value={m.id}
                checked={maceta === m.id}
                onChange={() => setMaceta(m.id)}
                className="visually-hidden"
              />
              {m.label}
              {m.extra ? ` (+${formatPrice(m.extra)})` : ''}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={styles.buyBar}>
        <div className={styles.qty} role="group" aria-label="Cantidad">
          <button type="button" onClick={() => setCantidad((c) => Math.max(1, c - 1))} aria-label="Restar una">
            −
          </button>
          <output aria-live="polite">{cantidad}</output>
          <button type="button" onClick={() => setCantidad((c) => c + 1)} aria-label="Sumar una">
            +
          </button>
        </div>
        <button type="button" className="btn" onClick={() => addItem(planta, { maceta, quantity: cantidad })}>
          Agregar al carrito · {formatPrice(total)}
        </button>
      </div>
    </div>
  )
}
