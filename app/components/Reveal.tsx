'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

const SELECTOR = 'main section, [data-reveal]'

/**
 * Hace aparecer suave cada sección al entrar en pantalla.
 * El CSS solo oculta si hay JavaScript y si la persona no pidió reducir el movimiento.
 * También vigila las secciones que aparecen después (por ejemplo el catálogo, que se
 * arma en el navegador), para que ninguna quede oculta.
 */
export default function Reveal() {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.documentElement
    root.dataset.reveal = 'on'

    const pendientes = () =>
      Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter((el) => !el.classList.contains('is-visible'))

    if (!('IntersectionObserver' in window)) {
      const mostrarTodo = () => pendientes().forEach((el) => el.classList.add('is-visible'))
      mostrarTodo()
      const mo = new MutationObserver(mostrarTodo)
      mo.observe(document.body, { childList: true, subtree: true })
      return () => mo.disconnect()
    }

    const observados = new WeakSet<Element>()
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
    const observar = () =>
      pendientes().forEach((el) => {
        if (observados.has(el)) return
        observados.add(el)
        io.observe(el)
      })

    observar()
    const mo = new MutationObserver(observar)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      mo.disconnect()
      io.disconnect()
    }
  }, [pathname])

  return null
}
