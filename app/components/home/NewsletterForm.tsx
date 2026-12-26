'use client'

import { useState } from 'react'

/** Formulario de suscripción. Proyecto conceptual: no envía datos a ningún servidor. */
export default function NewsletterForm() {
  const [enviado, setEnviado] = useState(false)
  const [error, setError] = useState('')

  if (enviado) {
    return (
      <p role="status" className="lead">
        Listo. Tu código es <strong>RAICES</strong>: usalo al pagar para tener 15% de descuento.
      </p>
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
