import Image from 'next/image'
import styles from './Phrase.module.css'

/**
 * Respiro: frase de marca con el isotipo en el medio.
 * Usar como máximo dos por página para que funcione como pausa.
 */
export default function Phrase({ left, right }: { left: string; right: string }) {
  return (
    <div className={styles.phrase}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.left}>{left}</p>
        <Image src="/HTu eleccion.png" alt="" width={140} height={140} className={styles.iso} />
        <p className={styles.right}>{right}</p>
      </div>
    </div>
  )
}
