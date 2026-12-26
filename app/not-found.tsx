import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container stack">
        <h1 className="h1">No encontramos esta página</h1>
        <p className="lead">Puede que la planta ya no esté o que la dirección tenga un error.</p>
        <div className="btnRow">
          <Link href="/plantas" className="btn">
            Ver todas las plantas
          </Link>
          <Link href="/encontra-tu-planta" className="btn btn--secondary">
            Hacer el test
          </Link>
        </div>
      </div>
    </section>
  )
}
