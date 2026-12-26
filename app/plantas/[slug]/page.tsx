import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Phrase from '../../components/Phrase'
import PlantCard from '../../components/PlantCard'
import CompraProducto from '../../components/producto/CompraProducto'
import {
  esParaVosSi,
  fichaRapida,
  formatPrice,
  getPlantaBySlug,
  luzTexto,
  parecidas,
  plantaSlug,
  plantas,
  riegoTexto,
  slugify,
} from '../../lib/catalogo'
import styles from './producto.module.css'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return plantas.map((p) => ({ slug: plantaSlug(p) }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPlantaBySlug((await params).slug)
  if (!p) return {}
  return {
    title: `${p.nombreCotidiano} (${p.nombreProfesional})`,
    description: `${p.descripcion}. ${luzTexto[p.luz]}. Riego: ${riegoTexto[p.cuidado].toLowerCase()}. Llega con maceta y ficha de cuidado.`,
    openGraph: { images: [p.imagen] },
  }
}

const sinFondo = (imagen: string) =>
  `/sinFondo/${imagen.replace(/^.*\//, '').replace(/\.(jpe?g|png)$/i, '')}-removebg-preview.png`

export default async function ProductoPage({ params }: Props) {
  const p = getPlantaBySlug((await params).slug)
  if (!p) notFound()

  return (
    <>
      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container stack" style={{ '--stack-gap': '1.5rem' } as React.CSSProperties}>
          <nav aria-label="Migas de pan" className="muted">
            <Link href="/">Inicio</Link> / <Link href="/plantas">Plantas</Link> /{' '}
            <Link href={`/plantas?luz=${slugify(p.luz)}`}>{p.luz}</Link> /{' '}
            <span aria-current="page">{p.nombreCotidiano}</span>
          </nav>

          <div className={styles.main}>
            {/* [1] Galería */}
            <div className={styles.gallery}>
              <div className={styles.mainImg}>
                <Image src={p.imagen} alt={`${p.nombreCotidiano} en maceta`} fill priority sizes="(max-width: 860px) 100vw, 600px" className={styles.cover} />
              </div>
              <div className={styles.thumbs}>
                <div className={styles.thumb}>
                  <Image src={sinFondo(p.imagen)} alt={`${p.nombreCotidiano} sin fondo, para ver su forma`} fill sizes="150px" className={styles.contain} />
                </div>
                <div className={`placeholder ${styles.thumb}`}>En un ambiente</div>
                <div className={`placeholder ${styles.thumb}`}>Detalle de hoja</div>
                <div className={`placeholder ${styles.thumb}`}>Tamaño en la mano</div>
              </div>
            </div>

            {/* [2] Decisión de compra */}
            <div className="stack" style={{ '--stack-gap': '1.25rem' } as React.CSSProperties}>
              {p.cuidado === 'Muy fácil' && <p className="eyebrow">Ideal para empezar</p>}
              <div className="stack" style={{ '--stack-gap': '0.25rem' } as React.CSSProperties}>
                <h1 className="h1">{p.nombreCotidiano}</h1>
                <p className="mono">{p.nombreProfesional}</p>
              </div>
              <p className={styles.price}>
                {formatPrice(p.precio)} <span className="muted">· maceta y ficha incluidas</span>
              </p>
              <p className="lead">{p.descripcion}.</p>

              <div className="panel panel--surface stack" style={{ '--stack-gap': '0.5rem' } as React.CSSProperties}>
                <h2 className={styles.smallTitle}>Es para vos si…</h2>
                <ul className="checkList">
                  {esParaVosSi(p).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="eyebrow" style={{ marginBottom: '0.5rem' }}>Ficha rápida</h2>
                <dl className="factList">
                  {fichaRapida(p).map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.valor}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <CompraProducto planta={p} />

              <ul className={`muted ${styles.info}`}>
                <li>Llega en 48 horas a CABA y GBA.</li>
                <li>Garantía de 30 días: si no se adapta, te ayudamos o la cambiamos.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* [6] Información larga en acordeones nativos */}
      <section className="section section--surface" aria-labelledby="mas-info">
        <div className="container">
          <h2 id="mas-info" className={`h2 ${styles.sectionTitle}`}>
            Todo sobre tu {p.nombreCotidiano.toLowerCase()}
          </h2>
          <div className={styles.accordions}>
            <details open>
              <summary>Cuidados paso a paso</summary>
              <ul>
                <li>Luz: {luzTexto[p.luz].toLowerCase()}.</li>
                <li>Riego: {riegoTexto[p.cuidado].toLowerCase()}.</li>
                <li>Limpiá las hojas con un paño húmedo una vez al mes.</li>
                <li>{p.caracteristicas.join(' · ')}.</li>
              </ul>
            </details>
            <details>
              <summary>Envío y embalaje</summary>
              <p>Viaja en una caja pensada para plantas, con la maceta protegida. CABA y GBA en 48 horas.</p>
            </details>
            <details>
              <summary>Cambios y garantía</summary>
              <p>Si en los primeros 30 días la planta no se adapta, escribinos: te ayudamos a recuperarla o la cambiamos.</p>
            </details>
          </div>
        </div>
      </section>

      {/* [8] Plantas parecidas */}
      <section className="section" aria-labelledby="parecidas">
        <div className="container">
          <h2 id="parecidas" className={`h2 ${styles.sectionTitle}`}>
            También te pueden gustar
          </h2>
          <div className="grid" style={{ '--cols': 4 } as React.CSSProperties}>
            {parecidas(p).map((x) => (
              <PlantCard key={x.id} planta={x} />
            ))}
          </div>
        </div>
      </section>

      <Phrase left="Mi hogar es donde" right="estén mis plantas" />
    </>
  )
}
