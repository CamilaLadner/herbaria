import Image from 'next/image'
import Link from 'next/link'
import Phrase from './components/Phrase'
import SensacionTabs from './components/home/SensacionTabs'
import NewsletterForm from './components/home/NewsletterForm'
import styles from './page.module.css'

const pasos = [
  { n: '01', titulo: 'Contanos tu espacio', texto: 'Luz, tiempo, mascotas y lugar. Son 5 preguntas.' },
  { n: '02', titulo: 'Recibí 3 recomendaciones', texto: 'Cada una con el porqué: qué necesita y por qué te va.' },
  { n: '03', titulo: 'Llega lista para vivir', texto: 'Con maceta y su ficha de cuidado impresa.' },
]

const atajos = [
  { titulo: 'Poca luz', href: '/plantas?luz=poca-luz', img: '/porLuz1.jpg' },
  { titulo: 'Para principiantes', href: '/plantas?cuidado=muy-facil', img: '/porCuidado1.jpg' },
  { titulo: 'Seguras para mascotas', href: '/plantas?mascotas=apta', img: '/petFriendly1.jpg' },
  { titulo: 'Espacios chicos', href: '/plantas?tamano=pequena', img: '/porTamanio2.jpg' },
]

const promesas = [
  { titulo: 'Garantía de 30 días', texto: 'Si no se adapta a tu casa, te ayudamos a recuperarla o la cambiamos.' },
  { titulo: 'Envío cuidado', texto: 'Embalaje pensado para plantas. CABA y GBA en 48 horas.' },
  { titulo: 'Te acompañamos', texto: 'Consultas de cuidado por WhatsApp, también después de comprar.' },
]

const notas = [
  { tema: 'Riego', titulo: 'Cómo saber si tu planta necesita agua', img: '/nuestroProyecto/quienesSomos.jpeg' },
  { tema: 'Luz', titulo: 'Qué significa luz indirecta en un departamento', img: '/imagenSlug/porLuzSlug.jpg' },
  { tema: 'Mascotas', titulo: 'Plantas seguras si convivís con gatos', img: '/imagenSlug/petFriendlySlug2.jpeg' },
]

export default function Home() {
  return (
    <>
      {/* [1] Hero: promesa y una acción principal. En mobile el texto va primero. */}
      <section className="section" aria-labelledby="hero-titulo">
        <div className={`container ${styles.hero}`}>
          <div className="stack" style={{ '--stack-gap': '1.5rem' } as React.CSSProperties}>
            <p className="eyebrow">Vivero online · Buenos Aires</p>
            <h1 id="hero-titulo" className="h1">
              La planta justa para tu espacio y tu ritmo.
            </h1>
            <p className="lead">
              Contanos cuánta luz tenés y cuánto tiempo le podés dedicar. Te recomendamos 3 plantas que van a
              estar bien con vos.
            </p>
            <div className="btnRow btnRow--stack-mobile">
              <Link href="/encontra-tu-planta" className="btn">
                Encontrá tu planta en 1 minuto
              </Link>
              <Link href="/plantas" className="btn btn--secondary">
                Ver todas las plantas
              </Link>
            </div>
            <p className="eyebrow">Maceta incluida · Ficha de cuidado · Garantía 30 días</p>
          </div>
          <div className={styles.heroMedia}>
            <Image
              src="/fondoVerde2.png"
              alt=""
              fill
              priority
              sizes="(max-width: 860px) 100vw, 560px"
              className={styles.contain}
            />
          </div>
        </div>
      </section>

      <Phrase left="La tierra sonríe en flores" right="y nosotros aprendemos a mirar" />

      {/* [2] Cómo funciona */}
      <section id="como-funciona" className="section section--surface" aria-labelledby="como-titulo">
        <div className="container">
          <h2 id="como-titulo" className={`h2 ${styles.sectionTitle}`}>
            Elegir una planta no debería ser a ciegas
          </h2>
          <ol className={`grid grid--stack-mobile ${styles.steps}`} style={{ '--cols': 3 } as React.CSSProperties}>
            {pasos.map((p) => (
              <li key={p.n} className="stack" style={{ '--stack-gap': '0.5rem' } as React.CSSProperties}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {p.n}
                </span>
                <h3 className="h3">{p.titulo}</h3>
                <p className="muted">{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* [3] Atajos por necesidad: abren el catálogo con el filtro puesto */}
      <section className="section" aria-labelledby="necesidad-titulo">
        <div className="container">
          <div className="sectionHead">
            <h2 id="necesidad-titulo" className="h2">
              ¿Qué necesitás?
            </h2>
            <Link href="/plantas" className="textLink">
              Ver todos los filtros →
            </Link>
          </div>
          <ul className={`grid ${styles.plainList}`} style={{ '--cols': 4 } as React.CSSProperties}>
            {atajos.map((a) => (
              <li key={a.titulo}>
                <Link href={a.href} className={styles.shortcut}>
                  <span className={styles.shortcutMedia}>
                    <Image src={a.img} alt="" fill sizes="(max-width: 760px) 50vw, 280px" className={styles.cover} />
                  </span>
                  <span className={styles.shortcutLabel}>{a.titulo}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* [4] Elegí cómo querés sentirte */}
      <section className="section" aria-labelledby="sensacion-titulo">
        <div className="container">
          <h2 id="sensacion-titulo" className={`h2 ${styles.sectionTitle}`}>
            Elegí cómo querés sentirte
          </h2>
          <SensacionTabs />
        </div>
      </section>

      {/* [5] La ficha: el diferencial de marca */}
      <section id="ficha" className="section section--surface" aria-labelledby="ficha-titulo">
        <div className={`container ${styles.split}`}>
          <div className={`panel ${styles.fichaDemo}`} aria-hidden="true">
            <div className={styles.fichaImg}>
              <Image
                src="/sinFondo/Peperomia_-removebg-preview.png"
                alt=""
                fill
                sizes="(max-width: 860px) 80vw, 400px"
                className={styles.contain}
              />
            </div>
            <p className="eyebrow">N.º 018 · Ficha de cuidado</p>
            <p className={styles.fichaName}>Peperomia</p>
            <p className="mono">Peperomia obtusifolia</p>
          </div>
          <div className="stack" style={{ '--stack-gap': '1.5rem' } as React.CSSProperties}>
            <p className="eyebrow">Cada planta llega con su ficha</p>
            <h2 id="ficha-titulo" className="h2">
              Todo lo que necesitás saber, en una tarjeta
            </h2>
            <dl className="factList">
              <div>
                <dt>Luz</dt>
                <dd>Media, indirecta</dd>
              </div>
              <div>
                <dt>Riego</dt>
                <dd>Cada 10 a 14 días. Perdona olvidos</dd>
              </div>
              <div>
                <dt>Mascotas</dt>
                <dd>Segura para gatos y perros</dd>
              </div>
              <div>
                <dt>Tamaño</dt>
                <dd>Pequeña · ideal para estantes y escritorios</dd>
              </div>
            </dl>
            <div>
              <Link href="/plantas/peperomia" className="btn btn--secondary">
                Ver la ficha completa
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* [6] Confianza: promesas que la marca puede cumplir */}
      <section id="confianza" className="section" aria-labelledby="confianza-titulo">
        <div className="container">
          <h2 id="confianza-titulo" className={`h2 ${styles.sectionTitle}`}>
            Comprar plantas online, sin miedo
          </h2>
          <ul className={`grid grid--stack-mobile ${styles.plainList}`} style={{ '--cols': 3 } as React.CSSProperties}>
            {promesas.map((p) => (
              <li key={p.titulo} className="panel stack" style={{ '--stack-gap': '0.5rem' } as React.CSSProperties}>
                <h3 className="h3">{p.titulo}</h3>
                <p className="muted">{p.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* [7] Guía de cuidados */}
      <section id="guia" className="section" aria-labelledby="guia-titulo">
        <div className="container">
          <div className="sectionHead">
            <h2 id="guia-titulo" className="h2">
              Guía de cuidados
            </h2>
            <p className="mono">Notas en preparación</p>
          </div>
          <ul className={`grid grid--stack-mobile ${styles.plainList}`} style={{ '--cols': 3 } as React.CSSProperties}>
            {notas.map((n) => (
              <li key={n.titulo} className="stack" style={{ '--stack-gap': '0.75rem' } as React.CSSProperties}>
                <div className={styles.noteMedia}>
                  <Image src={n.img} alt="" fill sizes="(max-width: 760px) 100vw, 380px" className={styles.cover} />
                </div>
                <p className="eyebrow">{n.tema}</p>
                <h3 className="h3">{n.titulo}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* [8] Newsletter: único lugar del descuento */}
      <section className="section section--sage" aria-labelledby="newsletter-titulo">
        <div className={`container ${styles.split}`}>
          <div className="stack" style={{ '--stack-gap': '0.5rem' } as React.CSSProperties}>
            <h2 id="newsletter-titulo" className="h2">
              15% en tu primera compra
            </h2>
            <p className="muted">Sumate y recibí un consejo de cuidado por mes. Sin spam.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>

      <Phrase left="Si vas a dar amor," right="que tenga raíces" />
    </>
  )
}
