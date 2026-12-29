'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useClientValue } from '../../lib/useClientValue'
import styles from './PromoBar.module.css'

/** Aviso fijo, en una sola línea y que se puede cerrar (reemplaza la marquesina). */
export default function PromoBar() {
  const noCerrado = useClientValue(() => sessionStorage.getItem('herbaria-aviso') !== 'cerrado', false)
  const [cerrado, setCerrado] = useState(false)

  if (!noCerrado || cerrado) return null

  return (
    <div className={styles.bar} role="region" aria-label="Aviso">
      <p>
        <Link href="/#suscribirte" className={styles.link}>
          Suscribite y recibí un código de 15% para tu primera compra
        </Link>{' '}
        · Envío gratis desde $ 15.000
      </p>
      <button
        type="button"
        className={styles.close}
        onClick={() => {
          sessionStorage.setItem('herbaria-aviso', 'cerrado')
          setCerrado(true)
        }}
        aria-label="Cerrar aviso"
      >
        ×
      </button>
    </div>
  )
}
