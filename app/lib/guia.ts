import { plantas } from './catalogo'
import type { Planta } from '../mockData/plantas'

/*
  Guía de cuidados: notas cortas y prácticas.
  Las plantas que se nombran salen del catálogo, para que lo que dice la nota
  coincida siempre con las fichas.
*/

export type Bloque = {
  titulo: string
  texto?: string
  lista?: string[]
}

export type Nota = {
  slug: string
  tema: string
  titulo: string
  bajada: string
  img: string
  /** Qué parte de la foto mostrar cuando se recorta. */
  foco?: string
  lectura: string
  bloques: Bloque[]
  /** Filtro del catálogo que conviene abrir al terminar la nota. */
  filtro: { label: string; href: string }
  /** Plantas del catálogo que ilustran la nota. */
  plantas: (p: Planta) => boolean
  fuente?: string
}

const nombres = (f: (p: Planta) => boolean) =>
  plantas
    .filter(f)
    .map((p) => p.nombreCotidiano)
    .join(', ')

export const notas: Nota[] = [
  {
    slug: 'como-saber-si-tu-planta-necesita-agua',
    tema: 'Riego',
    titulo: 'Cómo saber si tu planta necesita agua',
    bajada: 'Regar por calendario es la forma más común de ahogar una planta. Mejor mirá la tierra.',
    img: '/nuestroProyecto/quienesSomos.jpeg',
    foco: 'center 35%',
    lectura: '3 minutos',
    bloques: [
      {
        titulo: 'La prueba del dedo',
        texto:
          'Hundí un dedo en la tierra, unos 2 o 3 centímetros. Si sale seco, es momento de regar. Si sale húmedo o con tierra pegada, esperá un par de días y volvé a probar.',
      },
      {
        titulo: 'Levantá la maceta',
        texto:
          'Una maceta con la tierra seca pesa bastante menos que recién regada. Después de unas semanas vas a reconocer la diferencia sin tocar la tierra.',
      },
      {
        titulo: 'Señales que te da la planta',
        lista: [
          'Hojas caídas y tierra seca: le falta agua.',
          'Hojas amarillas y tierra siempre húmeda: le sobra agua.',
          'Puntas marrones y secas: suele ser aire seco o riego muy irregular.',
        ],
      },
      {
        titulo: 'Cómo regar bien',
        lista: [
          'Regá despacio hasta que el agua salga por los agujeros de la maceta.',
          'A los 15 minutos, tirá el agua que quedó en el plato.',
          'En invierno la planta crece menos: espaciá los riegos.',
        ],
      },
      {
        titulo: 'Si te olvidás seguido',
        texto: `Elegí plantas que perdonan olvidos. En el catálogo son las de cuidado muy fácil: ${nombres(
          (p) => p.cuidado === 'Muy fácil'
        )}.`,
      },
    ],
    filtro: { label: 'Ver plantas de cuidado muy fácil', href: '/plantas?cuidado=muy-facil' },
    plantas: (p) => p.cuidado === 'Muy fácil',
  },
  {
    slug: 'que-significa-luz-indirecta',
    tema: 'Luz',
    titulo: 'Qué significa luz indirecta en un departamento',
    bajada: 'Es la luz de un lugar claro donde el sol no toca la planta. Así la reconocés en tu casa.',
    img: '/imagenSlug/porLuzSlug.jpg',
    lectura: '3 minutos',
    bloques: [
      {
        titulo: 'La prueba de la sombra',
        texto:
          'Al mediodía, poné la mano unos 30 centímetros arriba de donde va a ir la planta y mirá la sombra que hace.',
        lista: [
          'Sombra nítida, de bordes marcados: luz directa.',
          'Sombra suave, con bordes borrosos: luz indirecta.',
          'Casi no hay sombra: poca luz.',
        ],
      },
      {
        titulo: 'Según la orientación de la ventana',
        texto:
          'En Buenos Aires las ventanas que dan al norte reciben más sol, y las que dan al sur, menos. Una cortina fina convierte el sol directo en luz indirecta.',
      },
      {
        titulo: 'Cómo leer las fichas de Herbaria',
        lista: [
          `Mucha luz natural: cerca de la ventana, aguanta algunas horas de sol. ${nombres(
            (p) => p.luz === 'Mucha luz natural'
          )}.`,
          `Luz media: a uno o dos metros de la ventana, sin sol directo. ${nombres((p) => p.luz === 'Luz media')}.`,
          `Poca luz: pasillos o rincones lejos de la ventana. ${nombres((p) => p.luz === 'Poca luz')}.`,
        ],
      },
      {
        titulo: 'Señales de que la luz no alcanza',
        texto:
          'Tallos largos y finos que se estiran hacia la ventana, hojas nuevas más chicas o que pierden su dibujo. Acercala de a poco a la luz.',
      },
    ],
    filtro: { label: 'Ver plantas para luz media', href: '/plantas?luz=luz-media' },
    plantas: (p) => p.luz === 'Luz media',
  },
  {
    slug: 'plantas-seguras-si-convivis-con-gatos',
    tema: 'Mascotas',
    titulo: 'Plantas seguras si convivís con gatos',
    bajada: 'Muchas plantas de interior son tóxicas para gatos y perros. Estas no.',
    img: '/imagenSlug/petFriendlySlug2.jpeg',
    foco: 'center 80%',
    lectura: '2 minutos',
    bloques: [
      {
        titulo: 'Seguras para gatos y perros',
        texto: `Según la lista de plantas de la ASPCA, estas plantas del catálogo no son tóxicas para gatos ni perros: ${nombres(
          (p) => p.petFriendly
        )}.`,
      },
      {
        titulo: 'Mejor evitarlas si tenés mascotas',
        texto: `La misma lista marca como tóxicas a estas plantas del catálogo: ${nombres(
          (p) => !p.petFriendly
        )}. Pueden causar vómitos, babeo o irritación en la boca si las muerden.`,
      },
      {
        titulo: 'Tres cosas para tener en cuenta',
        lista: [
          'Que no sea tóxica no quiere decir que sea comida: si la come en cantidad, puede caerle mal igual.',
          'Las colgantes y los estantes altos ayudan con los gatos curiosos.',
          'Si tu mascota mordió una planta tóxica o no sabés cuál es, consultá con tu veterinaria y llevá una foto de la planta.',
        ],
      },
    ],
    filtro: { label: 'Ver plantas seguras para mascotas', href: '/plantas?mascotas=apta' },
    plantas: (p) => p.petFriendly,
    fuente: 'Lista de plantas tóxicas y no tóxicas de la ASPCA (aspca.org).',
  },
]

export function getNota(slug: string): Nota | undefined {
  return notas.find((n) => n.slug === slug)
}
