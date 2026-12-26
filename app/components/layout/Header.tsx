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
  { href: '/guia', label: 'Guía de cuidados' },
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
                  aria-current={pathname === l.href || pathname.startsWith(l.href + '/') ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={toggleTheme}
            aria-pressed={dark}
            aria-label="Modo oscuro"
          >
            {dark ? <IconoSol /> : <IconoLuna />}
          </button>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={openCart}
            aria-label={totalItems > 0 ? `Carrito, ${totalItems} ${totalItems === 1 ? 'producto' : 'productos'}` : 'Carrito, vacío'}
          >
            <IconoBolsa />
            {totalItems > 0 && (
              <span className={styles.badge} aria-hidden="true">
                {totalItems}
              </span>
            )}
          </button>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.menuBtn}`}
            aria-expanded={menuOpen}
            aria-controls="menu-principal"
            aria-label="Menú"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <IconoCerrar /> : <IconoMenu />}
          </button>
        </div>
      </div>
    </header>
  )
}

const svg = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
}

function IconoLuna() {
  return (
    <svg {...svg}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
    </svg>
  )
}

function IconoSol() {
  return (
    <svg {...svg}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

function IconoBolsa() {
  return (
    <svg {...svg}>
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  )
}

function IconoMenu() {
  return (
    <svg {...svg}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

function IconoCerrar() {
  return (
    <svg {...svg}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}
