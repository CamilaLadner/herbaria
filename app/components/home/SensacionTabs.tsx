'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import PlantCard from '../PlantCard'
import { plantas, slugify } from '../../lib/catalogo'

const sensaciones = [
  { nombre: 'Calma', texto: 'Plantas que ayudan a bajar un cambio: hojas suaves, poco mantenimiento.' },
  { nombre: 'Energía', texto: 'Aromáticas y colores vivos para arrancar con ganas.' },
  { nombre: 'Frescura', texto: 'Verdes claros y aromas que aligeran el ambiente.' },
  { nombre: 'Orden', texto: 'Formas limpias y verticales para espacios prolijos.' },
]

/** Pestañas accesibles: flechas, Inicio y Fin mueven entre pestañas. */
export default function SensacionTabs() {
  const [activa, setActiva] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = sensaciones.length - 1
    const next =
      e.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
      : e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null
    if (next === null) return
    e.preventDefault()
    setActiva(next)
    tabs.current[next]?.focus()
  }

  const s = sensaciones[activa]
  const lista = plantas.filter((p) => p.sensacion.includes(s.nombre))

  return (
    <div className="stack" style={{ '--stack-gap': '2rem' } as React.CSSProperties}>
      <div role="tablist" aria-label="Sensaciones" className="btnRow">
        {sensaciones.map((x, i) => (
          <button
            key={x.nombre}
            ref={(el) => {
              tabs.current[i] = el
            }}
            role="tab"
            id={`tab-${slugify(x.nombre)}`}
            aria-selected={i === activa}
            aria-controls="panel-sensacion"
            tabIndex={i === activa ? 0 : -1}
            className="chip"
            onClick={() => setActiva(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {x.nombre}
          </button>
        ))}
      </div>
      <div key={s.nombre} role="tabpanel" id="panel-sensacion" aria-labelledby={`tab-${slugify(s.nombre)}`} className="stack animIn">
        <p className="lead">{s.texto}</p>
        <div className="grid" style={{ '--cols': 4 } as React.CSSProperties}>
          {lista.slice(0, 4).map((p) => (
            <PlantCard key={p.id} planta={p} />
          ))}
        </div>
        <p>
          <Link href={`/plantas?sensacion=${slugify(s.nombre)}`} className="textLink">
            Ver las {lista.length} plantas de {s.nombre.toLowerCase()} →
          </Link>
        </p>
      </div>
    </div>
  )
}
