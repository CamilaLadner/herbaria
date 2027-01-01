'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '../../context/CartContext'
import { formatPrice, plantaSlug } from '../../lib/catalogo'
import {
  catalogoDesde,
  etiquetaParcial,
  etiquetasResultado,
  preguntas,
  resultado,
  type Respuestas,
} from '../../lib/test'
import styles from './Test.module.css'

const TEST_KEY = 'herbaria-test'

export default function Test() {
  const { addItem } = useCart()
  const [paso, setPaso] = useState(0)
  const [respuestas, setRespuestas] = useState<Respuestas>({})
  const [error, setError] = useState(false)
  const [terminado, setTerminado] = useState(false)
  const titulo = useRef<HTMLHeadingElement>(null)

  // El progreso se guarda en la pestaña: si abrís una ficha y volvés, seguís donde estabas.
  const restaurado = useRef(false)
  const saltarFoco = useRef(false)
  useLayoutEffect(() => {
    try {
      const raw = sessionStorage.getItem(TEST_KEY)
      if (raw) {
        // Al volver no se mueve el foco: la persona sigue donde estaba.
        saltarFoco.current = true
        const g = JSON.parse(raw) as { paso: number; respuestas: Respuestas; terminado: boolean }
        /* eslint-disable react-hooks/set-state-in-effect -- se lee un sistema externo (sessionStorage) una vez, al montar */
        setRespuestas(g.respuestas ?? {})
        setPaso(Math.min(Math.max(0, g.paso ?? 0), preguntas.length - 1))
        setTerminado(Boolean(g.terminado))
        /* eslint-enable react-hooks/set-state-in-effect */
      }
    } catch {
      /* si el dato guardado está roto, se empieza de cero */
    }
    restaurado.current = true
  }, [])

  useEffect(() => {
    if (!restaurado.current) return
    sessionStorage.setItem(TEST_KEY, JSON.stringify({ paso, respuestas, terminado }))
  }, [paso, respuestas, terminado])

  // Al cambiar de pantalla, el foco va al título para que se anuncie la nueva pregunta.
  const primeraVez = useRef(true)
  useEffect(() => {
    if (primeraVez.current) {
      primeraVez.current = false
      return
    }
    if (saltarFoco.current) {
      saltarFoco.current = false
      return
    }
    titulo.current?.focus()
  }, [paso, terminado])

  const p = preguntas[paso]
  const valor = respuestas[p.id]

  const siguiente = () => {
    if (!valor && !p.opcional) {
      setError(true)
      return
    }
    setError(false)
    if (paso < preguntas.length - 1) setPaso(paso + 1)
    else setTerminado(true)
  }

  if (terminado) {
    const { recs, exactas } = resultado(respuestas)
    const mas = exactas - recs.filter((r) => !r.parcial).length
    const catalogo = catalogoDesde(respuestas)
    const tituloResultado =
      exactas >= 3
        ? 'Estas 3 plantas van a estar bien con vos'
        : exactas > 0
          ? `${exactas === 1 ? 'Encontramos 1 planta' : `Encontramos ${exactas} plantas`} para todo lo que elegiste`
          : 'Ninguna planta cumple todo lo que elegiste'
    const bajada =
      exactas >= 3
        ? null
        : exactas > 0
          ? 'Sumamos otras que coinciden en parte y te marcamos en qué no.'
          : 'Estas son las que más se acercan. Te marcamos en qué no coinciden.'
    const resumen = preguntas
      .map((q) => {
        const o = q.opciones.find((op) => op.value === respuestas[q.id])
        return o?.resumen ?? o?.label
      })
      .filter(Boolean)

    return (
      <section className="section" aria-labelledby="resultado-titulo">
        <div className="container stack" style={{ '--stack-gap': '2.5rem' } as React.CSSProperties}>
          <div className="stack">
            <h1 id="resultado-titulo" className={`h1 ${styles.resultTitle}`} tabIndex={-1} ref={titulo}>
              {tituloResultado}
            </h1>
            {bajada && <p className="lead">{bajada}</p>}
            <div className="btnRow" style={{ alignItems: 'center' }}>
              <ul className={styles.summary} aria-label="Tus respuestas">
                {resumen.map((r) => (
                  <li key={r} className="chip">
                    {r}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={styles.linkBtn}
                onClick={() => {
                  setTerminado(false)
                  setPaso(0)
                }}
              >
                Editar respuestas
              </button>
            </div>
          </div>

          <ol className={`grid grid--stack-mobile ${styles.results}`} style={{ '--cols': 3 } as React.CSSProperties}>
            {recs.map((r, i) => (
              <li key={r.planta.id} className={`panel ${styles.result} animIn`} style={{ animationDelay: `${i * 120}ms` }}>
                <p className="eyebrow">{r.parcial ? etiquetaParcial : etiquetasResultado[i]}</p>
                <div className={styles.resultImg}>
                  <Image src={r.planta.imagen} alt="" fill sizes="(max-width: 760px) 100vw, 380px" className={styles.cover} />
                </div>
                <h2 className="h3">{r.planta.nombreCotidiano}</h2>
                <p className="mono">{r.planta.nombreProfesional}</p>
                <h3 className={styles.why}>Por qué te la recomendamos</h3>
                <ul className="checkList">
                  {r.razones.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                {r.aviso && (
                  <p className={styles.aviso}>
                    <span className="visually-hidden">No coincide en todo: </span>
                    {r.aviso}.
                  </p>
                )}
                <div className={styles.resultFoot}>
                  <p className={styles.price}>{formatPrice(r.planta.precio)}</p>
                  <div className="btnRow">
                    <Link href={`/plantas/${plantaSlug(r.planta)}`} className="btn btn--secondary btn--small">
                      Ver ficha<span className="visually-hidden"> de {r.planta.nombreCotidiano}</span>
                    </Link>
                    <button type="button" className="btn btn--small" onClick={() => addItem(r.planta)}>
                      Agregar<span className="visually-hidden"> {r.planta.nombreCotidiano} al carrito</span>
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className={`panel panel--surface ${styles.more}`}>
            <div>
              <h2 className="h3">¿Ninguna te convence?</h2>
              <p className="muted">
                {catalogo.sinFiltros.length > 0
                  ? `En el catálogo te mostramos ${catalogo.cantidad === 1 ? 'la que cumple' : `las ${catalogo.cantidad} que cumplen`} el resto de tus respuestas, sin filtrar por ${catalogo.sinFiltros.join(' ni por ')}.`
                  : mas > 0
                    ? `Hay ${mas === 1 ? '1 planta más que también encaja' : `${mas} plantas más que también encajan`} con tus respuestas.`
                    : 'Mirá el catálogo con los filtros que salen de tus respuestas.'}
              </p>
            </div>
            <Link href={catalogo.url} className="btn btn--secondary">
              Verlas en el catálogo
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section" aria-labelledby="pregunta-titulo">
      <div className={`container ${styles.quiz}`}>
        <div className={styles.progress}>
          <p className="eyebrow" id="progreso">
            Pregunta {paso + 1} de {preguntas.length}
          </p>
          <div
            className={styles.track}
            role="progressbar"
            aria-labelledby="progreso"
            aria-valuemin={1}
            aria-valuemax={preguntas.length}
            aria-valuenow={paso + 1}
          >
            <div style={{ width: `${((paso + 1) / preguntas.length) * 100}%` }} />
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            siguiente()
          }}
          className="stack"
          style={{ '--stack-gap': '1.5rem' } as React.CSSProperties}
        >
          <fieldset key={paso} className={`${styles.fieldset} animIn`} aria-describedby={error ? 'pregunta-error' : 'pregunta-ayuda'}>
            <legend>
              <h1 id="pregunta-titulo" className="h2" tabIndex={-1} ref={titulo}>
                {p.titulo}
              </h1>
            </legend>
            <p id="pregunta-ayuda" className="lead">
              {p.ayuda}
            </p>
            {error && (
              <p id="pregunta-error" className="fieldError" role="alert">
                Elegí una opción para seguir.
              </p>
            )}
            <div className={styles.options}>
              {p.opciones.map((o) => (
                <label key={o.value} className={`${styles.option} ${valor === o.value ? styles.optionOn : ''}`}>
                  <input
                    type="radio"
                    name={p.id}
                    value={o.value}
                    checked={valor === o.value}
                    onChange={() => {
                      setRespuestas({ ...respuestas, [p.id]: o.value })
                      setError(false)
                    }}
                  />
                  <span>
                    <span className={styles.optionLabel}>{o.label}</span>
                    <span className="muted">{o.detalle}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className={styles.actions}>
            {paso > 0 ? (
              <button type="button" className="btn btn--secondary" onClick={() => setPaso(paso - 1)}>
                Anterior
              </button>
            ) : (
              <Link href="/" className="btn btn--secondary">
                Salir
              </Link>
            )}
            <button type="submit" className="btn">
              {paso === preguntas.length - 1 ? (valor ? 'Ver mis plantas' : 'Saltear y ver mis plantas') : 'Siguiente'}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
