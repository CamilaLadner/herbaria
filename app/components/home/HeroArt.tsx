'use client'

import Image from 'next/image'
import { useClientValue } from '../../lib/useClientValue'
import styles from './HeroArt.module.css'

type Variante = 'arco' | 'arco-foto' | 'difuminado' | 'original'

/**
 * Imagen del inicio en dos tratamientos para comparar.
 * Por defecto: arco. Para comparar, agregá ?hero=arco-foto, ?hero=difuminado o ?hero=original a la dirección.
 */
export default function HeroArt() {
  const variante = useClientValue<Variante>(() => {
    const v = new URLSearchParams(window.location.search).get('hero')
    return v === 'arco-foto' || v === 'difuminado' || v === 'original' ? v : 'arco'
  }, 'arco')

  if (variante === 'difuminado') {
    return (
      <div className={`${styles.media} ${styles.difuminado}`}>
        <Image src="/hero/hojas-difuminada.png" alt="" fill priority sizes="(max-width: 860px) 100vw, 560px" className={styles.img} />
      </div>
    )
  }

  if (variante === 'arco-foto') {
    // La foto recortada en arco; la hoja de arriba a la derecha queda entera por encima
    return (
      <div className={styles.media}>
        <Image
          src="/hero/hojas-arco.png"
          alt=""
          fill
          priority
          sizes="(max-width: 860px) 100vw, 560px"
          className={`${styles.img} ${styles.sombra}`}
        />
      </div>
    )
  }

  if (variante === 'original') {
    return (
      <div className={styles.media}>
        <Image src="/fondoVerde2.png" alt="" fill priority sizes="(max-width: 860px) 100vw, 560px" className={styles.img} />
      </div>
    )
  }

  return (
    <div className={`${styles.media} ${styles.arco}`}>
      <span className={styles.arch} aria-hidden="true" />
      <div className={styles.arcoImg}>
        <Image
          src="/hero/hojas-limpia.png"
          alt=""
          fill
          priority
          sizes="(max-width: 860px) 100vw, 560px"
          className={`${styles.img} ${styles.sombra}`}
        />
      </div>
    </div>
  )
}
