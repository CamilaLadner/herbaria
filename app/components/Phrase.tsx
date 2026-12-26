import Image from 'next/image'
import styles from './Phrase.module.css'

/**
 * Respiro: frase de marca con el isotipo en el medio, como en la web publicada.
 * Usar como máximo dos por página para que funcione como pausa.
 */
export default function Phrase({ left, right }: { left: string; right: string }) {
  return (
    <div className={styles.phrase} data-reveal="sides">
      <div className={`container ${styles.inner}`}>
        <p className={styles.left}>{left}</p>
        <div className={styles.isoWrap}>
          <Image src="/HTu eleccion.png" alt="" width={200} height={200} className={styles.iso} />
        </div>
        <p className={styles.right}>{right}</p>
      </div>
    </div>
  )
}
