import type { Planta } from '../mockData/plantas'
import { ambientes, aplicarFiltros, plantas, slugify, type Seleccion } from './catalogo'

export type Respuestas = {
  lugar?: string
  luz?: Planta['luz']
  tiempo?: 'poco' | 'algo' | 'mucho'
  mascotas?: 'si' | 'no'
  sensacion?: string
}

export type Pregunta = {
  id: keyof Respuestas
  titulo: string
  ayuda: string
  opcional?: boolean
  opciones: { value: string; label: string; detalle: string; resumen?: string }[]
}

export const preguntas: Pregunta[] = [
  {
    id: 'lugar',
    titulo: '¿Dónde la vas a poner?',
    ayuda: 'Elegí el lugar donde va a pasar la mayor parte del tiempo.',
    opciones: [
      { value: 'Interior', label: 'Living o comedor', detalle: 'Un ambiente principal de la casa' },
      { value: 'Dormitorio', label: 'Dormitorio', detalle: 'Un lugar tranquilo' },
      { value: 'Oficina / Escritorio', label: 'Escritorio u oficina', detalle: 'Cerca de donde trabajás' },
      { value: 'Balcón', label: 'Balcón o terraza', detalle: 'Al aire libre, con o sin techo' },
      { value: 'Cocina', label: 'Cocina', detalle: 'Ideal para aromáticas' },
      { value: 'Baño', label: 'Baño', detalle: 'Húmedo y, a veces, con poca luz' },
    ],
  },
  {
    id: 'luz',
    titulo: '¿Cuánta luz entra donde la vas a poner?',
    ayuda: 'Mirá el lugar a media mañana. Si dudás entre dos, elegí la de menos luz.',
    opciones: [
      { value: 'Mucha luz natural', label: 'Mucha luz', detalle: 'Junto a una ventana luminosa o en un balcón' },
      { value: 'Luz media', label: 'Luz media', detalle: 'A dos o tres metros de una ventana' },
      { value: 'Poca luz', label: 'Poca luz', detalle: 'Pasillo, baño o lugar sin ventana' },
    ],
  },
  {
    id: 'tiempo',
    titulo: '¿Cuánto tiempo le podés dedicar?',
    ayuda: 'Sin culpa: hay plantas para todos los ritmos.',
    opciones: [
      { value: 'poco', label: 'Muy poco', detalle: 'Me olvido de regar o viajo seguido' },
      { value: 'algo', label: 'Un rato por semana', detalle: 'Puedo revisarla una vez por semana' },
      { value: 'mucho', label: 'Me encanta cuidarlas', detalle: 'Le dedico tiempo con gusto' },
    ],
  },
  {
    id: 'mascotas',
    titulo: '¿Convivís con gatos o perros?',
    ayuda: 'Si la respuesta es sí, solo te recomendamos plantas seguras para ellos.',
    opciones: [
      { value: 'si', label: 'Sí', detalle: 'Solo plantas seguras para mascotas', resumen: 'Con mascotas' },
      { value: 'no', label: 'No', detalle: 'Cualquier planta está bien', resumen: 'Sin mascotas' },
    ],
  },
  {
    id: 'sensacion',
    titulo: '¿Cómo querés sentirte en ese lugar?',
    ayuda: 'Es opcional. Nos ayuda a desempatar entre plantas parecidas.',
    opcional: true,
    opciones: [
      { value: 'Calma', label: 'Calma', detalle: 'Bajar un cambio' },
      { value: 'Energía', label: 'Energía', detalle: 'Arrancar con ganas' },
      { value: 'Frescura', label: 'Frescura', detalle: 'Un aire más liviano' },
      { value: 'Orden', label: 'Orden', detalle: 'Un espacio prolijo y claro' },
      { value: 'Vitalidad', label: 'Vitalidad', detalle: 'Mucho verde y movimiento' },
    ],
  },
]

const ordenLuz: Planta['luz'][] = ['Poca luz', 'Luz media', 'Mucha luz natural']
const ordenCuidado: Planta['cuidado'][] = ['Muy fácil', 'Fácil', 'Intermedio']

/** Hasta qué cuidado acepta cada respuesta de tiempo. */
const cuidadoMax: Record<NonNullable<Respuestas['tiempo']>, number> = { poco: 0, algo: 1, mucho: 2 }

const cuidadosAceptados = (t: Respuestas['tiempo']) =>
  t ? ordenCuidado.slice(0, cuidadoMax[t] + 1) : ordenCuidado

const luzCorta = (l: Planta['luz']) => (l === 'Mucha luz natural' ? 'mucha luz' : l.toLowerCase())

export type Recomendacion = {
  planta: Planta
  puntaje: number
  razones: string[]
  /** true si no cumple la luz o el tiempo elegidos. */
  parcial: boolean
  /** En qué no coincide, para avisarlo junto a la planta. */
  aviso?: string
}

/** Desempate estable que cambia con las respuestas, para no favorecer siempre a la más barata. */
function desempate(r: Respuestas, id: string): number {
  const texto = `${r.lugar}|${r.luz}|${r.tiempo}|${r.mascotas}|${r.sensacion}|${id}`
  let h = 2166136261
  for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 16777619)
  return h >>> 0
}

/** Filtros del catálogo que equivalen a las respuestas. Es el mismo criterio que usa el test. */
function seleccionDesde(r: Respuestas, sin: ('luz' | 'cuidado')[] = []): Seleccion {
  const sel: Seleccion = {}
  if (r.luz && !sin.includes('luz')) sel.luz = [slugify(r.luz)]
  if (r.tiempo && r.tiempo !== 'mucho' && !sin.includes('cuidado')) sel.cuidado = cuidadosAceptados(r.tiempo).map(slugify)
  if (r.mascotas === 'si') sel.mascotas = ['apta']
  return sel
}

/**
 * Luz, tiempo y mascotas son requisitos. Lugar y sensación solo ordenan.
 * Si no alcanzan tres plantas que cumplan todo, se suman las que más se acercan
 * (un paso de luz o de cuidado), marcadas como parciales. Mascotas nunca se relaja.
 */
export function recomendar(r: Respuestas): Recomendacion[] {
  const candidatas = r.mascotas === 'si' ? plantas.filter((p) => p.petFriendly) : plantas
  const enLugar = new Set(
    ambientes.find((a) => a.nombre === r.lugar)?.plantas.map((p) => p.id) ?? []
  )

  const evaluadas = candidatas.map((p) => {
    const distLuz = r.luz ? Math.abs(ordenLuz.indexOf(p.luz) - ordenLuz.indexOf(r.luz)) : 0
    const distCuidado = r.tiempo ? Math.max(0, ordenCuidado.indexOf(p.cuidado) - cuidadoMax[r.tiempo]) : 0

    let puntaje = 0
    const razones: string[] = []

    if (r.luz && distLuz === 0) razones.push(`Le va bien con ${luzCorta(r.luz)}`)

    if (r.tiempo === 'poco' && p.cuidado === 'Muy fácil') {
      puntaje += 1
      razones.push('Perdona olvidos de riego')
    } else if (r.tiempo === 'algo' && distCuidado === 0) {
      razones.push(`Cuidado ${p.cuidado.toLowerCase()}`)
    } else if (r.tiempo === 'mucho' && p.cuidado === 'Intermedio') {
      puntaje += 1
      razones.push('Agradece la atención que le das')
    }

    if (enLugar.has(p.id)) {
      puntaje += 2
      razones.push('Se adapta bien a ese lugar')
    }

    if (r.sensacion && p.sensacion.includes(r.sensacion)) {
      puntaje += 2
      razones.push(`Transmite ${r.sensacion.toLowerCase()}`)
    }

    const avisos: string[] = []
    if (distLuz > 0 && r.luz) {
      avisos.push(
        ordenLuz.indexOf(p.luz) > ordenLuz.indexOf(r.luz)
          ? `Pide ${luzCorta(p.luz)}, más de la que tenés: acercala a una ventana`
          : `Pide ${luzCorta(p.luz)}: cuidala del sol directo`
      )
    }
    if (distCuidado > 0) avisos.push('Necesita un poco más de atención de la que contaste')

    // Si convive con mascotas, la seguridad siempre se muestra como segunda razón.
    const lista = r.mascotas === 'si' ? [razones[0], 'Segura para gatos y perros', ...razones.slice(1)] : razones
    return {
      rec: {
        planta: p,
        puntaje,
        razones: lista.filter(Boolean).slice(0, 3),
        parcial: distLuz > 0 || distCuidado > 0,
        aviso: avisos.length ? avisos.join('. ') : undefined,
      } as Recomendacion,
      distLuz,
      distCuidado,
    }
  })

  // Orden de cercanía: cumple todo; solo un paso de cuidado; solo un paso de luz; un paso de cada uno.
  const nivel = (e: { distLuz: number; distCuidado: number }) =>
    e.distLuz === 0 && e.distCuidado === 0
      ? 0
      : e.distLuz === 0 && e.distCuidado === 1
        ? 1
        : e.distLuz === 1 && e.distCuidado === 0
          ? 2
          : e.distLuz === 1 && e.distCuidado === 1
            ? 3
            : 9

  return evaluadas
    .filter((e) => nivel(e) < 9)
    .sort(
      (a, b) =>
        nivel(a) - nivel(b) ||
        b.rec.puntaje - a.rec.puntaje ||
        desempate(r, a.rec.planta.id) - desempate(r, b.rec.planta.id)
    )
    .map((e) => e.rec)
}

/** Las tres que se muestran: las que cumplen todo y, si faltan, las que más se acercan. */
export function resultado(r: Respuestas) {
  const todas = recomendar(r)
  const exactas = todas.filter((x) => !x.parcial).length
  return { recs: todas.slice(0, 3), exactas }
}

export const etiquetasResultado = ['Tu mejor opción', 'También va con vos', 'Otra buena opción']
export const etiquetaParcial = 'Coincide en parte'

/**
 * Lleva las respuestas al catálogo con el mismo criterio del test.
 * Si ninguna planta cumple todo, saca primero la luz y después el cuidado,
 * para no abrir nunca un catálogo vacío. Mascotas se mantiene siempre.
 */
export function catalogoDesde(r: Respuestas): {
  url: string
  cantidad: number
  /** Filtros que se sacaron porque ninguna planta cumplía todo. */
  sinFiltros: ('luz' | 'cuidado')[]
} {
  const intentos: ('luz' | 'cuidado')[][] = [[], ['luz'], ['luz', 'cuidado']]
  for (const sin of intentos) {
    const sel = seleccionDesde(r, sin)
    const cantidad = aplicarFiltros(plantas, sel).length
    if (cantidad > 0 || sin.length === 2) {
      const params = new URLSearchParams()
      for (const [k, v] of Object.entries(sel)) if (v?.length) params.set(k, v.join(','))
      const q = params.toString()
      return { url: q ? `/plantas?${q}` : '/plantas', cantidad, sinFiltros: sin }
    }
  }
  return { url: '/plantas', cantidad: plantas.length, sinFiltros: [] }
}

/** Compatibilidad: solo la dirección del catálogo. */
export function urlCatalogoDesde(r: Respuestas): string {
  return catalogoDesde(r).url
}
