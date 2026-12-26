'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Hace aparecer suave cada sección al entrar en pantalla.
 * El CSS solo oculta si hay JavaScript y si la persona no pidió reducir el movimiento.
 */
export default function Reveal() {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.documentElement
    root.dataset.reveal = 'on'
    const els = Array.from(document.querySelectorAll<HTMLElement>('main section, [data-reveal]'))

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  return null
}
