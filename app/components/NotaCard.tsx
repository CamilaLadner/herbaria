import Image from 'next/image'
import Link from 'next/link'
import type { Nota } from '../lib/guia'
import styles from './NotaCard.module.css'

/** Tarjeta de nota de la guía: toda la tarjeta lleva a la nota. */
export default function NotaCard({ nota, headingLevel = 3 }: { nota: Nota; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3'
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Image
          src={nota.img}
          alt=""
          fill
          sizes="(max-width: 760px) 100vw, 380px"
          className={styles.img}
          style={{ objectPosition: nota.foco ?? 'center' }}
        />
      </div>
      <div className={styles.body}>
        <p className="eyebrow">
          {nota.tema} · {nota.lectura}
        </p>
        <Heading className={styles.title}>
          <Link href={`/guia/${nota.slug}`} className={styles.link}>
            {nota.titulo}
          </Link>
        </Heading>
      </div>
    </article>
  )
}
