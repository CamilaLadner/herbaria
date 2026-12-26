'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Planta } from '../mockData/plantas'
import { useCart } from '../context/CartContext'
import { datosTarjeta, formatPrice, plantaSlug } from '../lib/catalogo'
import styles from './PlantCard.module.css'

/** Toda la tarjeta lleva a la ficha; "Agregar" es un botón aparte. */
export default function PlantCard({ planta, headingLevel = 3 }: { planta: Planta; headingLevel?: 2 | 3 }) {
  const { addItem } = useCart()
  const Heading = `h${headingLevel}` as 'h2' | 'h3'
  const href = `/plantas/${plantaSlug(planta)}`

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Image
          src={planta.imagen}
          alt=""
          fill
          sizes="(max-width: 760px) 50vw, (max-width: 1024px) 33vw, 280px"
          className={styles.img}
        />
      </div>
      <div className={styles.body}>
        <Heading className={styles.name}>
          <Link href={href} className={styles.link}>
            {planta.nombreCotidiano}
          </Link>
        </Heading>
        <p className="mono">{planta.nombreProfesional}</p>
        <p className={styles.data}>{datosTarjeta(planta).join(' · ')}</p>
        <div className={styles.foot}>
          <p className={styles.price}>{formatPrice(planta.precio)}</p>
          <button
            type="button"
            className="btn btn--secondary btn--small"
            onClick={() => addItem(planta)}
          >
            Agregar<span className="visually-hidden"> {planta.nombreCotidiano} al carrito</span>
          </button>
        </div>
      </div>
    </article>
  )
}
