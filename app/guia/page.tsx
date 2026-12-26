import type { Metadata } from 'next'
import Link from 'next/link'
import NotaCard from '../components/NotaCard'
import Phrase from '../components/Phrase'
import { notas } from '../lib/guia'

export const metadata: Metadata = {
  title: 'Guía de cuidados',
  description: 'Notas cortas para regar bien, entender la luz de tu casa y elegir plantas seguras para tus mascotas.',
}

export default function GuiaPage() {
  return (
    <>
      <section className="section" style={{ paddingTop: 'clamp(2.5rem, 5vw, 4rem)' }} aria-labelledby="guia-titulo">
        <div className="container stack" style={{ '--stack-gap': '1rem' } as React.CSSProperties}>
          <nav aria-label="Migas de pan" className="muted">
            <Link href="/">Inicio</Link> / <span aria-current="page">Guía de cuidados</span>
          </nav>
          <h1 id="guia-titulo" className="h1">
            Guía de cuidados
          </h1>
          <p className="lead">Lo justo para que tu planta esté bien: cuándo regar, dónde ponerla y cuáles convienen si convivís con mascotas.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }} aria-label="Notas">
        <div className="container">
          <ul className="grid grid--stack-mobile plainList" style={{ '--cols': 3 } as React.CSSProperties}>
            {notas.map((n) => (
              <li key={n.slug}>
                <NotaCard nota={n} headingLevel={2} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Phrase left="Si vas a dar amor," right="que tenga raíces" />
    </>
  )
}
