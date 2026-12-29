'use client'

import { useState } from 'react'
import { CODIGO_DESCUENTO } from '../../lib/catalogo'
import styles from './NewsletterForm.module.css'

/** Formulario de suscripción. Proyecto conceptual: no envía datos a ningún servidor. */
export default function NewsletterForm() {
  const [enviado, setEnviado] = useState(false)
  const [error, setError] = useState('')
  const [copiado, setCopiado] = useState(false)

  if (enviado) {
    return (
      <div role="status" className={`panel panel--surface ${styles.exito}`}>
        <p className={styles.titulo}>¡Gracias por sumarte!</p>
        <p>Este es tu código de 15% para la primera compra:</p>
        <div className={styles.codigoRow}>
          <span className={styles.codigo}>{CODIGO_DESCUENTO}</span>
          <button
            type="button"
            className="btn btn--secondary btn--small"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(CODIGO_DESCUENTO)
                setCopiado(true)
              } catch {
                setCopiado(false)
              }
            }}
          >
            {copiado ? 'Copiado' : 'Copiar código'}
          </button>
        </div>
        <p className="fieldHint">Escribilo al pagar, en el campo «Código de descuento».</p>
      </div>
    )
  }

  return (
    <form
      noValidate
      className="stack"
      onSubmit={(e) => {
        e.preventDefault()
        const input = e.currentTarget.elements.namedItem('email') as HTMLInputElement
        if (!input.validity.valid) {
          setError('Escribí un email válido, por ejemplo nombre@mail.com')
          input.focus()
          return
        }
        setEnviado(true)
      }}
    >
      <div className="field">
        <label htmlFor="newsletter-email">Tu email</label>
        <div className="btnRow btnRow--stack-mobile">
          <input
            id="newsletter-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'newsletter-error' : 'newsletter-hint'}
            style={{ flex: 1, minWidth: '14rem' }}
          />
          <button type="submit" className="btn">
            Suscribirme
          </button>
        </div>
        {error ? (
          <p id="newsletter-error" className="fieldError">{error}</p>
        ) : (
          <p id="newsletter-hint" className="fieldHint">Un consejo de cuidado por mes. Te das de baja cuando quieras.</p>
        )}
      </div>
    </form>
  )
}
