import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import NotaCard from '../../components/NotaCard'
import PlantCard from '../../components/PlantCard'
import { plantas } from '../../lib/catalogo'
import { getNota, notas } from '../../lib/guia'
import styles from './nota.module.css'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return notas.map((n) => ({ slug: n.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = getNota((await params).slug)
  if (!n) return {}
  return { title: n.titulo, description: n.bajada, openGraph: { images: [n.img] } }
}

export default async function NotaPage({ params }: Props) {
  const n = getNota((await params).slug)
  if (!n) notFound()

  const relacionadas = plantas.filter(n.plantas).slice(0, 4)
  const otras = notas.filter((o) => o.slug !== n.slug)

  return (
    <>
      <article>
        <header className="section" style={{ paddingTop: 'clamp(2.5rem, 5vw, 4rem)', paddingBottom: '2.5rem' }}>
          <div className={`container ${styles.head}`}>
            <nav aria-label="Migas de pan" className="muted">
              <Link href="/">Inicio</Link> / <Link href="/guia">Guía de cuidados</Link> /{' '}
              <span aria-current="page">{n.tema}</span>
            </nav>
            <p className="eyebrow">
              {n.tema} · {n.lectura} de lectura
            </p>
            <h1 className="h1">{n.titulo}</h1>
            <p className="lead">{n.bajada}</p>
          </div>
        </header>

        <div className={`container ${styles.coverWrap}`}>
          <div className={styles.cover}>
            <Image
              src={n.img}
              alt=""
              fill
              priority
              sizes="(max-width: 860px) 100vw, 736px"
              className={styles.coverImg}
              style={{ objectPosition: n.foco ?? 'center' }}
            />
          </div>
        </div>

        <div className={`section ${styles.bodyWrap}`}>
          <div className={`container ${styles.body}`}>
            {n.bloques.map((b) => (
              <section key={b.titulo} className={styles.block} aria-labelledby={`b-${b.titulo}`}>
                <h2 id={`b-${b.titulo}`} className="h3">
                  {b.titulo}
                </h2>
                {b.texto && <p>{b.texto}</p>}
                {b.lista && (
                  <ul className={styles.list}>
                    {b.lista.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            {n.fuente && <p className={styles.fuente}>Fuente: {n.fuente}</p>}
            <p>
              <Link href={n.filtro.href} className="btn">
                {n.filtro.label}
              </Link>
            </p>
          </div>
        </div>
      </article>

      <section className="section section--surface" aria-labelledby="relacionadas-titulo">
        <div className="container">
          <h2 id="relacionadas-titulo" className="h2" style={{ marginBottom: '2.5rem' }}>
            Plantas para empezar
          </h2>
          <div className="grid" style={{ '--cols': 4 } as React.CSSProperties}>
            {relacionadas.map((p) => (
              <PlantCard key={p.id} planta={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="otras-titulo">
        <div className="container">
          <h2 id="otras-titulo" className="h2" style={{ marginBottom: '2.5rem' }}>
            Seguí leyendo
          </h2>
          <ul className="grid grid--stack-mobile plainList" style={{ '--cols': 2 } as React.CSSProperties}>
            {otras.map((o) => (
              <li key={o.slug}>
                <NotaCard nota={o} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
