'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { precioLinea, useCart } from '../../context/CartContext'
import { CODIGO_DESCUENTO, COSTO_ENVIO, DESCUENTO, ENVIO_GRATIS_DESDE, formatPrice, macetas } from '../../lib/catalogo'
import styles from './Checkout.module.css'

type Campo = { id: string; label: string; autoComplete: string; type?: string; hint?: string; optional?: boolean; half?: boolean }

const campos: Campo[] = [
  { id: 'email', label: 'Email', autoComplete: 'email', type: 'email', hint: 'Para avisarte cuando sale el envío.' },
  { id: 'nombre', label: 'Nombre', autoComplete: 'given-name', half: true },
  { id: 'apellido', label: 'Apellido', autoComplete: 'family-name', half: true },
  { id: 'calle', label: 'Calle y número', autoComplete: 'address-line1' },
  { id: 'cp', label: 'Código postal', autoComplete: 'postal-code', half: true },
  { id: 'localidad', label: 'Localidad', autoComplete: 'address-level2', half: true },
  { id: 'telefono', label: 'Teléfono (opcional)', autoComplete: 'tel', type: 'tel', optional: true, hint: 'Por si el envío no te encuentra.' },
]

const FORM_KEY = 'herbaria-compra'

type Guardado = { valores: Record<string, string>; entrega: 'domicilio' | 'retiro'; codigoAplicado: boolean }

/**
 * Datos de envío y confirmación. Proyecto conceptual: no hay paso de pago,
 * no se cobra ni se guardan datos fuera del navegador.
 */
export default function Checkout() {
  const { lines, totalPrice, clearCart } = useCart()
  const router = useRouter()
  const [entrega, setEntrega] = useState<'domicilio' | 'retiro'>('domicilio')
  const [codigo, setCodigo] = useState('')
  const [codigoAplicado, setCodigoAplicado] = useState(false)
  const [codigoMsg, setCodigoMsg] = useState('')
  const [errores, setErrores] = useState<Record<string, string>>({})
  const resumenError = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const hayLineas = lines.length > 0

  // Lo que escribiste se guarda en la pestaña: si salís a buscar algo y volvés, sigue ahí.
  useEffect(() => {
    if (!hayLineas || !formRef.current) return
    try {
      const raw = sessionStorage.getItem(FORM_KEY)
      if (!raw) return
      const g = JSON.parse(raw) as Guardado
      for (const c of campos) {
        const input = formRef.current.elements.namedItem(c.id) as HTMLInputElement | null
        if (input && g.valores?.[c.id]) input.value = g.valores[c.id]
      }
      /* eslint-disable react-hooks/set-state-in-effect -- se lee un sistema externo (sessionStorage) una vez, al aparecer el formulario */
      if (g.entrega) setEntrega(g.entrega)
      if (g.codigoAplicado) {
        setCodigoAplicado(true)
        setCodigo(CODIGO_DESCUENTO)
        setCodigoMsg('Código aplicado: 15% de descuento.')
      }
      /* eslint-enable react-hooks/set-state-in-effect */
    } catch {
      /* si el dato guardado está roto, se empieza vacío */
    }
  }, [hayLineas])

  const guardar = (cambios: Partial<Guardado> = {}) => {
    const form = formRef.current
    if (!form) return
    const valores: Record<string, string> = {}
    for (const c of campos) valores[c.id] = (form.elements.namedItem(c.id) as HTMLInputElement | null)?.value ?? ''
    sessionStorage.setItem(FORM_KEY, JSON.stringify({ valores, entrega, codigoAplicado, ...cambios }))
  }

  const aplicarCodigo = (ok: boolean, msg: string) => {
    setCodigoAplicado(ok)
    setCodigoMsg(msg)
    guardar({ codigoAplicado: ok })
  }

  // Suscribirse sin salir de la compra: usa el email que ya escribiste arriba.
  const suscribirseAca = () => {
    const email = formRef.current?.elements.namedItem('email') as HTMLInputElement | null
    if (!email || !email.value.trim() || !email.validity.valid) {
      setCodigoMsg('Escribí tu email arriba y te suscribimos con ese.')
      email?.focus()
      return
    }
    setCodigo(CODIGO_DESCUENTO)
    aplicarCodigo(true, `Listo, te suscribimos con ${email.value.trim()}. Tu código es ${CODIGO_DESCUENTO} y ya lo aplicamos: 15% de descuento.`)
  }

  const envio = entrega === 'retiro' || totalPrice >= ENVIO_GRATIS_DESDE ? 0 : COSTO_ENVIO
  const descuento = codigoAplicado ? Math.round(totalPrice * DESCUENTO) : 0
  const total = totalPrice - descuento + envio

  if (lines.length === 0) {
    return (
      <section className="section">
        <div className="container stack">
          <h1 className="h2">Tu carrito está vacío</h1>
          <p className="muted">Agregá una planta para seguir con la compra.</p>
          <div>
            <Link href="/plantas" className="btn">
              Ver plantas
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const nuevos: Record<string, string> = {}
    for (const c of campos) {
      const input = form.elements.namedItem(c.id) as HTMLInputElement
      if (c.optional) continue
      if (!input.value.trim()) nuevos[c.id] = `Completá ${c.label.toLowerCase()}.`
      else if (!input.validity.valid) nuevos[c.id] = 'Revisá el formato, por ejemplo nombre@mail.com.'
    }
    setErrores(nuevos)
    if (Object.keys(nuevos).length) {
      requestAnimationFrame(() => resumenError.current?.focus())
      return
    }
    const nombre = (form.elements.namedItem('nombre') as HTMLInputElement).value
    sessionStorage.setItem(
      'herbaria-pedido',
      JSON.stringify({ numero: Math.floor(1000 + Math.random() * 9000), nombre, total, entrega })
    )
    sessionStorage.removeItem(FORM_KEY)
    clearCart()
    router.push('/compra/confirmacion')
  }

  return (
    <section className="section" style={{ paddingTop: '2.5rem' }}>
      <div className="container stack" style={{ '--stack-gap': '2rem' } as React.CSSProperties}>
        <ol className={styles.steps} aria-label="Pasos de la compra">
          <li aria-current="step">1. Envío</li>
          <li>2. Listo</li>
        </ol>

        <div className={styles.layout}>
          <form
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            onInput={() => guardar()}
            className="stack" style={{ '--stack-gap': '1.5rem' } as React.CSSProperties}>
            <h1 className="h2">¿A dónde te la mandamos?</h1>

            {Object.keys(errores).length > 0 && (
              <div ref={resumenError} tabIndex={-1} className={`panel ${styles.errorSummary}`} role="alert">
                <p>
                  <strong>Faltan {Object.keys(errores).length} datos para seguir:</strong>
                </p>
                <ul>
                  {Object.entries(errores).map(([id, msg]) => (
                    <li key={id}>
                      <a href={`#${id}`}>{msg}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className={styles.fields}>
              {campos.map((c) => (
                <div key={c.id} className={`field ${c.half ? styles.half : ''}`}>
                  <label htmlFor={c.id}>{c.label}</label>
                  <input
                    id={c.id}
                    name={c.id}
                    type={c.type ?? 'text'}
                    autoComplete={c.autoComplete}
                    required={!c.optional}
                    aria-invalid={errores[c.id] ? true : undefined}
                    aria-describedby={errores[c.id] ? `${c.id}-error` : c.hint ? `${c.id}-hint` : undefined}
                  />
                  {errores[c.id] ? (
                    <p id={`${c.id}-error`} className="fieldError">
                      {errores[c.id]}
                    </p>
                  ) : (
                    c.hint && (
                      <p id={`${c.id}-hint`} className="fieldHint">
                        {c.hint}
                      </p>
                    )
                  )}
                </div>
              ))}
            </div>

            <fieldset className={styles.delivery}>
              <legend className="h3">Forma de entrega</legend>
              {(
                [
                  { id: 'domicilio', t: 'Envío a domicilio', d: 'CABA y GBA, en 48 horas', p: totalPrice >= ENVIO_GRATIS_DESDE ? 'Gratis' : formatPrice(COSTO_ENVIO) },
                  { id: 'retiro', t: 'Retiro en punto de entrega', d: 'Palermo, de lunes a sábado', p: 'Gratis' },
                ] as const
              ).map((o) => (
                <label key={o.id} className={`${styles.deliveryOption} ${entrega === o.id ? styles.deliveryOn : ''}`}>
                  <input type="radio" name="entrega" value={o.id} checked={entrega === o.id} onChange={() => {
                      setEntrega(o.id)
                      guardar({ entrega: o.id })
                    }}
                  />
                  <span className={styles.deliveryText}>
                    <strong>{o.t}</strong>
                    <span className="muted">{o.d}</span>
                  </span>
                  <strong>{o.p}</strong>
                </label>
              ))}
            </fieldset>

            <div className={styles.actions}>
              <Link href="/plantas" className="textLink">
                ← Seguir comprando
              </Link>
              <button type="submit" className="btn">
                Confirmar pedido
              </button>
            </div>
            <p className="fieldHint">Proyecto conceptual: no se cobra nada ni se envían tus datos.</p>
          </form>

          <aside className={`panel panel--surface ${styles.summary}`} aria-labelledby="resumen-titulo">
            <h2 id="resumen-titulo" className="h3">
              Tu pedido
            </h2>
            <ul className={styles.items}>
              {lines.map((l) => (
                <li key={l.key}>
                  <Image src={l.planta.imagen} alt="" width={56} height={56} className={styles.thumb} />
                  <span className={styles.itemInfo}>
                    <strong>{l.planta.nombreCotidiano}</strong>
                    <span className="muted">Maceta {macetas.find((m) => m.id === l.maceta)?.label.toLowerCase()}</span>
                    <span className="muted">
                      {l.quantity} {l.quantity === 1 ? 'unidad' : 'unidades'}
                    </span>
                  </span>
                  <span className={styles.itemPrice}>{formatPrice(precioLinea(l))}</span>
                </li>
              ))}
            </ul>

            <div className="field">
              <label htmlFor="codigo">Código de descuento</label>
              <div className={styles.codeRow}>
                <input id="codigo" value={codigo} onChange={(e) => setCodigo(e.target.value)} aria-describedby="codigo-msg" />
                <button
                  type="button"
                  className="btn btn--secondary btn--small"
                  onClick={() => {
                    const ok =
                      codigo.trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') === CODIGO_DESCUENTO
                    aplicarCodigo(ok, ok ? 'Código aplicado: 15% de descuento.' : 'Ese código no existe.')
                  }}
                >
                  Aplicar
                </button>
              </div>
              <p id="codigo-msg" className={codigoAplicado ? 'fieldHint' : 'fieldError'} aria-live="polite">
                {codigoMsg}
              </p>
              {!codigoAplicado && (
                <p className="fieldHint">
                  ¿No tenés código?{' '}
                  <button type="button" className={`textLink ${styles.inlineLink}`} onClick={suscribirseAca}>
                    Suscribite con tu email y te damos uno de 15%
                  </button>
                  .
                </p>
              )}
            </div>

            <dl className={styles.totals}>
              <div>
                <dt>Subtotal</dt>
                <dd>{formatPrice(totalPrice)}</dd>
              </div>
              {descuento > 0 && (
                <div>
                  <dt>Descuento</dt>
                  <dd>− {formatPrice(descuento)}</dd>
                </div>
              )}
              <div>
                <dt>Envío</dt>
                <dd>{envio === 0 ? 'Gratis' : formatPrice(envio)}</dd>
              </div>
              <div className={styles.grand}>
                <dt>Total</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>
            <p className="fieldHint">Incluye maceta, ficha de cuidado y garantía de 30 días.</p>
          </aside>
        </div>
      </div>
    </section>
  )
}
