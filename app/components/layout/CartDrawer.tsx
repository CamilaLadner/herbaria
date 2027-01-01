'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { precioLinea, useCart } from '../../context/CartContext'
import { ENVIO_GRATIS_DESDE, formatPrice, macetas } from '../../lib/catalogo'
import styles from './CartDrawer.module.css'

/**
 * Carrito lateral con <dialog> nativo: el navegador retiene el foco adentro,
 * cierra con Escape y devuelve el foco al botón que lo abrió.
 */
export default function CartDrawer() {
  const { lines, isOpen, closeCart, removeLine, setQuantity, totalPrice, lastAdded } = useCart()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (isOpen && !d.open) d.showModal()
    if (!isOpen && d.open) d.close()
  }, [isOpen])

  const faltan = Math.max(0, ENVIO_GRATIS_DESDE - totalPrice)
  const progreso = Math.min(100, (totalPrice / ENVIO_GRATIS_DESDE) * 100)

  return (
    <dialog
      ref={ref}
      className={styles.drawer}
      aria-labelledby="carrito-titulo"
      onClose={closeCart}
      onClick={(e) => {
        if (e.target === ref.current) closeCart()
      }}
    >
      <div className={styles.panel}>
        <div className={styles.head}>
          <h2 id="carrito-titulo" className="h3">
            Tu carrito
          </h2>
          <button type="button" className={styles.close} onClick={closeCart}>
            Cerrar <span aria-hidden="true">×</span>
          </button>
        </div>

        {lastAdded && (
          <p role="status" className={styles.added}>
            Agregaste {lastAdded} al carrito.
          </p>
        )}

        {lines.length === 0 ? (
          <div className={styles.empty}>
            <p>Todavía no agregaste plantas.</p>
            <Link href="/encontra-tu-planta" className="btn" onClick={closeCart}>
              Encontrá tu planta
            </Link>
          </div>
        ) : (
          <>
            <div className={`panel panel--surface ${styles.shipping}`}>
              <p>
                {faltan > 0
                  ? `Te faltan ${formatPrice(faltan)} para el envío gratis`
                  : 'Tenés envío gratis'}
              </p>
              <div className={styles.track} aria-hidden="true">
                <div style={{ width: `${progreso}%` }} />
              </div>
            </div>

            <ul className={styles.list}>
              {lines.map((l) => (
                <li key={l.key} className={styles.line}>
                  <Image src={l.planta.imagen} alt="" width={72} height={72} className={styles.thumb} />
                  <div className={styles.info}>
                    <p className={styles.name}>{l.planta.nombreCotidiano}</p>
                    <p className="muted">Maceta {macetas.find((m) => m.id === l.maceta)?.label.toLowerCase()}</p>
                    <div className={styles.qty}>
                      <button
                        type="button"
                        onClick={() => setQuantity(l.key, l.quantity - 1)}
                        aria-label={`Quitar una ${l.planta.nombreCotidiano}`}
                      >
                        −
                      </button>
                      <span aria-label={`Cantidad: ${l.quantity}`}>{l.quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(l.key, l.quantity + 1)}
                        aria-label={`Sumar una ${l.planta.nombreCotidiano}`}
                      >
                        +
                      </button>
                      <button type="button" className={styles.remove} onClick={() => removeLine(l.key)}>
                        Quitar<span className="visually-hidden"> {l.planta.nombreCotidiano}</span>
                      </button>
                    </div>
                  </div>
                  <p className={styles.price}>{formatPrice(precioLinea(l))}</p>
                </li>
              ))}
            </ul>

            <div className={styles.foot}>
              <div className={styles.total}>
                <span>Subtotal</span>
                <strong>{formatPrice(totalPrice)}</strong>
              </div>
              <p className="muted">El envío y el descuento se calculan en el paso siguiente.</p>
              <Link href="/compra" className="btn btn--block" onClick={closeCart}>
                Finalizar compra
              </Link>
              <button type="button" className="btn btn--secondary btn--block" onClick={closeCart}>
                Seguir comprando
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}
