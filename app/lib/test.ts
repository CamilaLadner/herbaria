import type { Planta } from '../mockData/plantas'
import { ambientes, plantas, slugify } from './catalogo'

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

export type Recomendacion = { planta: Planta; puntaje: number; razones: string[] }

export function recomendar(r: Respuestas): Recomendacion[] {
  const candidatas = r.mascotas === 'si' ? plantas.filter((p) => p.petFriendly) : plantas
  const enLugar = new Set(
    ambientes.find((a) => a.nombre === r.lugar)?.plantas.map((p) => p.id) ?? []
  )

  return candidatas
    .map((p) => {
      let puntaje = 0
      const razones: string[] = []

      if (r.luz) {
        const dist = Math.abs(ordenLuz.indexOf(p.luz) - ordenLuz.indexOf(r.luz))
        if (dist === 0) {
          puntaje += 3
          razones.push(`Le va bien con ${r.luz === 'Mucha luz natural' ? 'mucha luz' : r.luz.toLowerCase()}`)
        } else if (dist === 1) puntaje += 1
        else puntaje -= 3
      }

      if (r.tiempo === 'poco') {
        puntaje += { 'Muy fácil': 3, Fácil: 1, Intermedio: -3 }[p.cuidado]
        if (p.cuidado === 'Muy fácil') razones.push('Perdona olvidos de riego')
      } else if (r.tiempo === 'algo') {
        puntaje += { 'Muy fácil': 2, Fácil: 2, Intermedio: 0 }[p.cuidado]
        if (p.cuidado !== 'Intermedio') razones.push(`Cuidado ${p.cuidado.toLowerCase()}`)
      } else if (r.tiempo === 'mucho') {
        puntaje += { 'Muy fácil': 1, Fácil: 1, Intermedio: 2 }[p.cuidado]
        if (p.cuidado === 'Intermedio') razones.push('Agradece la atención que le das')
      }

      if (enLugar.has(p.id)) {
        puntaje += 2
        razones.push('Se adapta bien a ese lugar')
      }

      if (r.sensacion && p.sensacion.includes(r.sensacion)) {
        puntaje += 2
        razones.push(`Transmite ${r.sensacion.toLowerCase()}`)
      }

      // Si convive con mascotas, la seguridad siempre se muestra como segunda razón.
      const lista = r.mascotas === 'si' ? [razones[0], 'Segura para gatos y perros', ...razones.slice(1)] : razones
      return { planta: p, puntaje, razones: lista.filter(Boolean).slice(0, 3) }
    })
    .sort((a, b) => b.puntaje - a.puntaje || a.planta.precio - b.planta.precio)
}

export const etiquetasResultado = ['Tu mejor opción', 'También va con vos', 'Otra buena opción']

/** Lleva las respuestas al catálogo como filtros. */
export function urlCatalogoDesde(r: Respuestas): string {
  const params = new URLSearchParams()
  if (r.luz) params.set('luz', slugify(r.luz))
  if (r.tiempo === 'poco') params.set('cuidado', 'muy-facil')
  if (r.tiempo === 'algo') params.set('cuidado', 'muy-facil,facil')
  if (r.mascotas === 'si') params.set('mascotas', 'apta')
  const q = params.toString()
  return q ? `/plantas?${q}` : '/plantas'
}
