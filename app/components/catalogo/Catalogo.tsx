'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import PlantCard from '../PlantCard'
import {
  aplicarFiltros,
  contarOpcion,
  etiquetaOpcion,
  filtros,
  leerSeleccion,
  plantas,
  sugerenciaSinResultados,
  type FiltroKey,
  type Seleccion,
} from '../../lib/catalogo'
import styles from './Catalogo.module.css'

type Orden = 'recomendadas' | 'menor-precio' | 'mayor-precio'

export default function Catalogo() {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const sel = leerSeleccion(new URLSearchParams(params.toString()))
  const orden = (params.get('orden') as Orden) || 'recomendadas'
  const [abierto, setAbierto] = useState<FiltroKey | null>(null)
  const sheet = useRef<HTMLDialogElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  // Los filtros viven en la URL: se comparten y el botón Atrás funciona.
  const actualizar = (next: Seleccion, nextOrden = orden) => {
    const p = new URLSearchParams()
    for (const g of filtros) {
      const v = next[g.key]
      if (v && v.length) p.set(g.key, v.join(','))
    }
    if (nextOrden !== 'recomendadas') p.set('orden', nextOrden)
    const q = p.toString()
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false })
  }

  const toggle = (key: FiltroKey, value: string) => {
    const vals = sel[key] ?? []
    const nextVals = vals.includes(value) ? vals.filter((v) => v !== value) : [...vals, value]
    actualizar({ ...sel, [key]: nextVals })
  }

  const limpiar = () => actualizar({})

  const filtradas = aplicarFiltros(plantas, sel)
  const resultado =
    orden === 'menor-precio'
      ? [...filtradas].sort((a, b) => a.precio - b.precio)
      : orden === 'mayor-precio'
        ? [...filtradas].sort((a, b) => b.precio - a.precio)
        : filtradas

  const activos = filtros.flatMap((g) => (sel[g.key] ?? []).map((v) => ({ key: g.key, value: v })))
  const sugerencia = resultado.length === 0 ? sugerenciaSinResultados(sel) : null

  // Cierra el desplegable con Escape o al hacer clic afuera
  useEffect(() => {
    if (!abierto) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        document.getElementById(`btn-filtro-${abierto}`)?.focus()
        setAbierto(null)
      }
    }
    const onClick = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) setAbierto(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [abierto])

  const opcionesDe = (key: FiltroKey, idPrefix: string) => {
    const g = filtros.find((f) => f.key === key)!
    return (
      <fieldset className={styles.fieldset}>
        <legend className="visually-hidden">{g.label}</legend>
        {g.opciones.map((o) => {
          const checked = sel[key]?.includes(o.value) ?? false
          const n = contarOpcion(sel, key, o.value)
          const id = `${idPrefix}-${key}-${o.value}`
          return (
            <div key={o.value} className={styles.option}>
              <input
                type="checkbox"
                id={id}
                checked={checked}
                disabled={!checked && n === 0}
                onChange={() => toggle(key, o.value)}
              />
              <label htmlFor={id}>
                {o.label} <span className="mono">({n})</span>
              </label>
            </div>
          )
        })}
      </fieldset>
    )
  }

  return (
    <>
      <section className="section" style={{ paddingTop: 'clamp(2.5rem, 5vw, 4rem)', paddingBottom: '2rem' }} aria-labelledby="catalogo-titulo">
        <div className="container stack" style={{ '--stack-gap': '0.75rem' } as React.CSSProperties}>
          <nav aria-label="Migas de pan" className="muted">
            <Link href="/">Inicio</Link> / <span aria-current="page">Plantas</span>
          </nav>
          <h1 id="catalogo-titulo" className="h1">
            Todas las plantas
          </h1>
          <p className="lead">Filtrá por lo que hace que una planta esté bien en tu casa.</p>
        </div>
      </section>

      <div className={styles.barWrap}>
        <div className={`container ${styles.bar}`} ref={barRef}>
          {/* Escritorio: desplegables */}
          <div className={styles.desktopFilters}>
            {filtros.map((g) => {
              const n = sel[g.key]?.length ?? 0
              return (
                <div key={g.key} className={styles.dd}>
                  <button
                    type="button"
                    id={`btn-filtro-${g.key}`}
                    className={`chip ${n ? 'chip--on' : ''}`}
                    aria-expanded={abierto === g.key}
                    aria-controls={`panel-filtro-${g.key}`}
                    onClick={() => setAbierto(abierto === g.key ? null : g.key)}
                  >
                    {g.label}
                    {n ? ` (${n})` : ''} <span aria-hidden="true">▾</span>
                  </button>
                  {abierto === g.key && (
                    <div id={`panel-filtro-${g.key}`} className={styles.popover}>
                      {opcionesDe(g.key, 'd')}
                      {g.key === 'luz' && (
                        <Link href="/encontra-tu-planta" className="textLink">
                          ¿No sabés cuánta luz tenés? Hacé el test
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Mobile: hoja de filtros */}
          <button
            type="button"
            className={`btn btn--secondary btn--small ${styles.mobileOnly}`}
            onClick={() => sheet.current?.showModal()}
          >
            Filtrar{activos.length ? ` (${activos.length})` : ''}
          </button>

          <label className={styles.sort}>
            <span>Ordenar</span>
            <select value={orden} onChange={(e) => actualizar(sel, e.target.value as Orden)}>
              <option value="recomendadas">Recomendadas</option>
              <option value="menor-precio">Menor precio</option>
              <option value="mayor-precio">Mayor precio</option>
            </select>
          </label>
        </div>
      </div>

      <section className="section" style={{ paddingTop: '1.5rem' }} aria-label="Resultados">
        <div className="container stack" style={{ '--stack-gap': '2rem' } as React.CSSProperties}>
          <div className={styles.activeRow}>
            {activos.length > 0 && (
              <ul className={styles.activeList} aria-label="Filtros activos">
                {activos.map((a) => (
                  <li key={a.key + a.value}>
                    <button type="button" className="chip chip--on" onClick={() => toggle(a.key, a.value)}>
                      {etiquetaOpcion(a.key, a.value)} <span aria-hidden="true">×</span>
                      <span className="visually-hidden">, quitar filtro</span>
                    </button>
                  </li>
                ))}
                <li>
                  <button type="button" className={styles.clear} onClick={limpiar}>
                    Limpiar todo
                  </button>
                </li>
              </ul>
            )}
            <p className="mono" role="status" aria-live="polite">
              {resultado.length} {resultado.length === 1 ? 'planta' : 'plantas'}
            </p>
          </div>

          {resultado.length === 0 ? (
            <div className={`panel ${styles.empty}`}>
              <h2 className="h3">No hay plantas con todos estos filtros</h2>
              {sugerencia && (
                <p className="muted">
                  Si sacás el filtro de {sugerencia.label.toLowerCase()} aparecen {sugerencia.cantidad}. También podés
                  hacer el test.
                </p>
              )}
              <div className="btnRow">
                {sugerencia && (
                  <button type="button" className="btn" onClick={() => actualizar({ ...sel, [sugerencia.key]: [] })}>
                    Sacar {sugerencia.label.toLowerCase()}
                  </button>
                )}
                <Link href="/encontra-tu-planta" className="btn btn--secondary">
                  Hacer el test
                </Link>
              </div>
            </div>
          ) : (
            <ul className={`grid ${styles.list}`} style={{ '--cols': 4 } as React.CSSProperties}>
              {resultado.map((p, i) => (
                <li key={p.id} style={{ display: 'contents' }}>
                  <PlantCard planta={p} headingLevel={2} />
                  {i === Math.min(5, resultado.length - 1) && (
                    <div className={`panel panel--surface ${styles.quizCard}`}>
                      <p className="h3">¿Todavía dudás?</p>
                      <p className="muted">Respondé 5 preguntas y te recomendamos 3 plantas.</p>
                      <Link href="/encontra-tu-planta" className="btn btn--block">
                        Hacer el test
                      </Link>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <dialog ref={sheet} className={styles.sheet} aria-labelledby="hoja-filtros-titulo">
        <div className={styles.sheetInner}>
          <div className={styles.sheetHead}>
            <h2 id="hoja-filtros-titulo" className="h3">
              Filtrar
            </h2>
            <button type="button" className={styles.clear} onClick={() => sheet.current?.close()}>
              Cerrar
            </button>
          </div>
          {filtros.map((g) => (
            <details key={g.key} className={styles.group} open={Boolean(sel[g.key]?.length)}>
              <summary>
                {g.label}
                {sel[g.key]?.length ? ` (${sel[g.key]!.length})` : ''}
              </summary>
              {opcionesDe(g.key, 'm')}
            </details>
          ))}
          <div className={styles.sheetActions}>
            <button type="button" className="btn btn--secondary" onClick={limpiar}>
              Limpiar
            </button>
            <button type="button" className="btn" onClick={() => sheet.current?.close()}>
              Ver {resultado.length} {resultado.length === 1 ? 'planta' : 'plantas'}
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
