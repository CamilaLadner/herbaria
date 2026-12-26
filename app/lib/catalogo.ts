import { plantasBase, seccionesPlantas, type Planta } from '../mockData/plantas'

/** Convierte un texto a un slug apto para URL: "Árbol de jade" → "arbol-de-jade". */
export function slugify(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export const plantas: Planta[] = plantasBase

export const plantaSlug = (p: Planta) => slugify(p.nombreCotidiano)

export function getPlantaBySlug(slug: string): Planta | undefined {
  return plantas.find((p) => plantaSlug(p) === slug)
}

export const formatPrice = (precio: number): string =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
  }).format(precio)

/** Datos de la ficha, en lenguaje cotidiano. Los textos de riego son orientativos. */
export const riegoTexto: Record<Planta['cuidado'], string> = {
  'Muy fácil': 'Cada 10 a 14 días. Perdona olvidos',
  Fácil: 'Cada 7 a 10 días, con la tierra seca',
  Intermedio: 'Frecuente. Revisá la tierra cada 3 o 4 días',
}

export const luzTexto: Record<Planta['luz'], string> = {
  'Mucha luz natural': 'Mucha luz, puede recibir algo de sol',
  'Luz media': 'Media, indirecta',
  'Poca luz': 'Se adapta a poca luz',
}

export const tamanoTexto: Record<Planta['tamano'], string> = {
  Pequeña: 'Pequeña · ideal para estantes y escritorios',
  Mediana: 'Mediana · para mesas y rincones',
  Grande: 'Grande · va en el piso',
}

export const mascotasTexto = (p: Planta) =>
  p.petFriendly ? 'Segura para gatos y perros' : 'Tóxica. Mejor fuera de su alcance'

export function fichaRapida(p: Planta) {
  return [
    { label: 'Luz', valor: luzTexto[p.luz] },
    { label: 'Riego', valor: riegoTexto[p.cuidado] },
    { label: 'Mascotas', valor: mascotasTexto(p) },
    { label: 'Tamaño', valor: tamanoTexto[p.tamano] },
  ]
}

/** "Es para vos si…": traduce los datos a situaciones de la vida real. */
export function esParaVosSi(p: Planta): string[] {
  const r: string[] = []
  if (p.cuidado === 'Muy fácil') r.push('Es tu primera planta o viajás seguido')
  else if (p.cuidado === 'Fácil') r.push('Podés revisarla una vez por semana')
  else r.push('Te gusta dedicarle tiempo a tus plantas')
  if (p.luz === 'Poca luz') r.push('Tu lugar tiene poca luz o no tiene ventana')
  else if (p.luz === 'Luz media') r.push('Tu lugar tiene luz media, sin sol directo')
  else r.push('Tenés un balcón o una ventana muy luminosa')
  r.push(p.petFriendly ? 'Convivís con gatos o perros' : 'No tenés mascotas que muerdan plantas')
  return r
}

/* ---------- Filtros del catálogo ---------- */

export type FiltroKey = 'luz' | 'cuidado' | 'mascotas' | 'tamano' | 'sensacion'

export type FiltroGrupo = {
  key: FiltroKey
  label: string
  opciones: { value: string; label: string }[]
  match: (p: Planta, value: string) => boolean
}

const unique = <T,>(arr: T[]) => Array.from(new Set(arr))

export const filtros: FiltroGrupo[] = [
  {
    key: 'luz',
    label: 'Luz',
    opciones: (['Mucha luz natural', 'Luz media', 'Poca luz'] as const).map((l) => ({
      value: slugify(l),
      label: l,
    })),
    match: (p, v) => slugify(p.luz) === v,
  },
  {
    key: 'cuidado',
    label: 'Cuidado',
    opciones: (['Muy fácil', 'Fácil', 'Intermedio'] as const).map((c) => ({
      value: slugify(c),
      label: c,
    })),
    match: (p, v) => slugify(p.cuidado) === v,
  },
  {
    key: 'mascotas',
    label: 'Mascotas',
    opciones: [{ value: 'apta', label: 'Segura para mascotas' }],
    match: (p, v) => v === 'apta' && p.petFriendly,
  },
  {
    key: 'tamano',
    label: 'Tamaño',
    opciones: (['Pequeña', 'Mediana', 'Grande'] as const).map((t) => ({
      value: slugify(t),
      label: t,
    })),
    match: (p, v) => slugify(p.tamano) === v,
  },
  {
    key: 'sensacion',
    label: 'Sensación',
    opciones: unique(plantas.flatMap((p) => p.sensacion)).map((s) => ({
      value: slugify(s),
      label: s,
    })),
    match: (p, v) => p.sensacion.some((s) => slugify(s) === v),
  },
]

export type Seleccion = Partial<Record<FiltroKey, string[]>>

/** Lee la selección de filtros desde los parámetros de la URL (?luz=luz-media,poca-luz). */
export function leerSeleccion(params: URLSearchParams): Seleccion {
  const sel: Seleccion = {}
  for (const g of filtros) {
    const raw = params.get(g.key)
    if (!raw) continue
    const valid = raw.split(',').filter((v) => g.opciones.some((o) => o.value === v))
    if (valid.length) sel[g.key] = valid
  }
  return sel
}

/** Dentro de un grupo, las opciones suman (O). Entre grupos, se restringe (Y). */
export function aplicarFiltros(lista: Planta[], sel: Seleccion, excepto?: FiltroKey): Planta[] {
  return lista.filter((p) =>
    filtros.every((g) => {
      if (g.key === excepto) return true
      const vals = sel[g.key]
      if (!vals || vals.length === 0) return true
      return vals.some((v) => g.match(p, v))
    })
  )
}

/** Cuántas plantas quedarían si se suma esta opción a la selección actual. */
export function contarOpcion(sel: Seleccion, key: FiltroKey, value: string): number {
  const base = aplicarFiltros(plantas, sel, key)
  const vals = sel[key] ?? []
  const nextVals = vals.includes(value) ? vals : [...vals, value]
  const g = filtros.find((f) => f.key === key)!
  return base.filter((p) => nextVals.some((v) => g.match(p, v))).length
}

/** Para el estado vacío: qué grupo conviene sacar y cuántas plantas aparecerían. */
export function sugerenciaSinResultados(sel: Seleccion) {
  let mejor: { key: FiltroKey; label: string; cantidad: number } | null = null
  for (const g of filtros) {
    if (!sel[g.key]?.length) continue
    const cantidad = aplicarFiltros(plantas, sel, g.key).length
    if (cantidad > 0 && (!mejor || cantidad > mejor.cantidad)) {
      mejor = { key: g.key, label: g.label, cantidad }
    }
  }
  return mejor
}

export function etiquetaOpcion(key: FiltroKey, value: string) {
  return filtros.find((g) => g.key === key)?.opciones.find((o) => o.value === value)?.label ?? value
}

/** Tres datos cortos para la tarjeta de producto. */
export function datosTarjeta(p: Planta) {
  const luz = { 'Mucha luz natural': 'Mucha luz', 'Luz media': 'Luz media', 'Poca luz': 'Poca luz' }[p.luz]
  return [luz, `Cuidado ${p.cuidado.toLowerCase()}`, p.petFriendly ? 'Apta mascotas' : 'No apta mascotas']
}

/** Plantas parecidas: misma luz y cuidado similar. */
export function parecidas(p: Planta, cantidad = 4): Planta[] {
  return plantas
    .filter((x) => x.id !== p.id)
    .map((x) => ({
      x,
      score: (x.luz === p.luz ? 2 : 0) + (x.cuidado === p.cuidado ? 1 : 0) + (x.petFriendly === p.petFriendly ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, cantidad)
    .map((s) => s.x)
}

/** Ambientes, tomados de la sección "POR AMBIENTE" de los datos. */
export const ambientes = seccionesPlantas.find((s) => s.nombre === 'POR AMBIENTE')?.categorias ?? []

export const ENVIO_GRATIS_DESDE = 15000
export const COSTO_ENVIO = 2500
export const CODIGO_DESCUENTO = 'RAICES'
export const DESCUENTO = 0.15

export const macetas = [
  { id: 'blanca', label: 'Cerámica blanca', extra: 0 },
  { id: 'barro', label: 'Barro natural', extra: 0 },
  { id: 'reciclada', label: 'Reciclada', extra: 900 },
] as const

export type MacetaId = (typeof macetas)[number]['id']
