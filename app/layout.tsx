import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import ThemeScript from './components/ThemeScript'
import PromoBar from './components/layout/PromoBar'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import CartDrawer from './components/layout/CartDrawer'
import Reveal from './components/Reveal'
import { CartProvider } from './context/CartContext'

const clashDisplay = localFont({
  src: [{ path: '../public/fonts/ClashDisplay/ClashDisplay-Regular.woff2', weight: '400', style: 'normal' }],
  variable: '--font-clash-display',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://viverodigital-herbaria.vercel.app'),
  title: {
    default: 'Herbaria · La planta justa para tu espacio y tu ritmo',
    template: '%s · Herbaria',
  },
  description:
    'Vivero online conceptual: contanos tu luz, tu tiempo y si tenés mascotas, y te recomendamos 3 plantas que van a estar bien con vos.',
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: 'Herbaria',
    images: ['/herosection1.jpg'],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" suppressHydrationWarning className={clashDisplay.variable}>
      <body>
        <ThemeScript />
        <CartProvider>
          <a href="#contenido-principal" className="skipLink">
            Saltar al contenido principal
          </a>
          <PromoBar />
          <Header />
          <main id="contenido-principal" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <Reveal />
        </CartProvider>
      </body>
    </html>
  )
}
