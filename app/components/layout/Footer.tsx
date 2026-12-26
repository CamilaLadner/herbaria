import Link from 'next/link'
import Image from 'next/image'
import styles from './Footer.module.css'

const columnas = [
  {
    titulo: 'Tienda',
    links: [
      { href: '/plantas', label: 'Todas las plantas' },
      { href: '/encontra-tu-planta', label: 'Encontrá tu planta' },
      { href: '/plantas?luz=poca-luz', label: 'Poca luz' },
      { href: '/plantas?mascotas=apta', label: 'Seguras para mascotas' },
    ],
  },
  {
    titulo: 'Ayuda',
    links: [
      { href: '/#confianza', label: 'Envíos' },
      { href: '/#confianza', label: 'Cambios y garantía' },
      { href: '/#como-funciona', label: 'Cómo funciona' },
    ],
  },
  {
    titulo: 'Herbaria',
    links: [
      { href: '/#ficha', label: 'La ficha de cuidado' },
      { href: '/guia', label: 'Guía de cuidados' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <p className={styles.name}>Herbaria</p>
          <p>Plantas elegidas para tu espacio y tu ritmo.</p>
          <Image src="/footer5.png" alt="" width={657} height={380} className={styles.flores} />
        </div>
        {columnas.map((c) => (
          <nav key={c.titulo} aria-label={c.titulo}>
            <h2 className={styles.colTitle}>{c.titulo}</h2>
            <ul>
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className={`container ${styles.bottom}`}>
        <p>© 2027 Herbaria · Proyecto conceptual de Camila Ladner. No se venden plantas reales.</p>
        <p className={styles.credito}>
          Foto de inicio:{' '}
          <a href="https://unsplash.com/@behy_studio" target="_blank" rel="noopener noreferrer">
            Behnam Norouzi
          </a>{' '}
          en{' '}
          <a href="https://unsplash.com/photos/sLXC_oNOdbA" target="_blank" rel="noopener noreferrer">
            Unsplash
          </a>
        </p>
      </div>
    </footer>
  )
}
