'use client'

import { useRef, type ReactNode } from 'react'
import styles from './Acordeon.module.css'

/**
 * Desplegable nativo (<details>) con apertura y cierre suaves.
 * Sigue funcionando con teclado y sin JavaScript; con "reducir movimiento" no anima.
 */
export default function Acordeon({
  titulo,
  children,
  abierto = false,
}: {
  titulo: string
  children: ReactNode
  abierto?: boolean
}) {
  const ref = useRef<HTMLDetailsElement>(null)
  const contenido = useRef<HTMLDivElement>(null)
  const anim = useRef<Animation | null>(null)

  const onClick = (e: React.MouseEvent) => {
    const det = ref.current
    const body = contenido.current
    if (!det || !body) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    e.preventDefault()
    anim.current?.cancel()

    const opts = { duration: 380, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' }
    if (!det.open) {
      det.open = true
      const h = body.scrollHeight
      anim.current = body.animate(
        [
          { height: '0px', opacity: 0 },
          { height: `${h}px`, opacity: 1 },
        ],
        opts
      )
    } else {
      const h = body.scrollHeight
      anim.current = body.animate(
        [
          { height: `${h}px`, opacity: 1 },
          { height: '0px', opacity: 0 },
        ],
        opts
      )
      anim.current.onfinish = () => {
        det.open = false
      }
    }
  }

  return (
    <details ref={ref} className={styles.item} open={abierto}>
      <summary className={styles.summary} onClick={onClick}>
        <span>{titulo}</span>
        <span className={styles.icon} aria-hidden="true" />
      </summary>
      <div ref={contenido} className={styles.body}>
        <div className={styles.inner}>{children}</div>
      </div>
    </details>
  )
}
