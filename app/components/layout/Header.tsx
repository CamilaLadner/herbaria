'use client'

import { useState } from 'react'
import { useClientValue } from '../../lib/useClientValue'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useCart } from '../../context/CartContext'
import styles from './Header.module.css'

const links = [
  { href: '/plantas', label: 'Plantas' },
  { href: '/encontra-tu-planta', label: 'Encontrá tu planta' },
  { href: '/#guia', label: 'Guía de cuidados' },
]

export default function Header() {
  const pathname = usePathname()
  const { openCart, totalItems } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const darkInicial = useClientValue(() => document.documentElement.classList.contains('dark'), false)
  const [darkElegido, setDark] = useState<boolean | null>(null)
  const dark = darkElegido ?? darkInicial

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo} aria-label="Herbaria, inicio">
          <Image
            src={dark ? '/logoDesktopDark.png' : '/logoNavBar.png'}
            alt=""
            width={140}
            height={40}
            priority
          />
        </Link>

        <nav
          id="menu-principal"
          aria-label="Principal"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
        >
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={pathname === l.href ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.themeMobile}`}
            onClick={toggleTheme}
            aria-pressed={dark}
          >
            Modo oscuro
          </button>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.themeDesktop}`}
            onClick={toggleTheme}
            aria-pressed={dark}
          >
            Modo oscuro
          </button>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={openCart}
            aria-label={totalItems > 0 ? `Carrito, ${totalItems} ${totalItems === 1 ? 'producto' : 'productos'}` : 'Carrito, vacío'}
          >
            Carrito{totalItems > 0 ? ` (${totalItems})` : ''}
          </button>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.menuBtn}`}
            aria-expanded={menuOpen}
            aria-controls="menu-principal"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? 'Cerrar' : 'Menú'}
          </button>
        </div>
      </div>
    </header>
  )
}
