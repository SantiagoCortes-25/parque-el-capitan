import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import EventBanner from '@/components/EventBanner'
import FloatingCTA from '@/components/FloatingCTA'

export const metadata: Metadata = {
  title: 'Parque El Capitán — Fuentes del Valle, San Pedro Garza García',
  description:
    'El espacio verde más querido de Fuentes del Valle. Conoce el parque, planea tu visita, únete a las jornadas de recuperación del Arroyo El Capitán.',
  keywords: [
    'Parque El Capitán',
    'Fuentes del Valle',
    'San Pedro Garza García',
    'parque natural',
    'Arroyo El Capitán',
    'voluntariado',
    'área verde',
  ],
  openGraph: {
    title: 'Parque El Capitán — Fuentes del Valle, San Pedro Garza García',
    description:
      'Un refugio natural en medio de la ciudad, sostenido por la mano de quienes lo cuidan.',
    url: 'https://parquecapitan.mx',
    siteName: 'Parque El Capitán',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Parque El Capitán — Fuentes del Valle',
      },
    ],
    locale: 'es_MX',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Parque El Capitán — Fuentes del Valle',
    description: 'Un refugio natural en medio de la ciudad.',
    images: ['https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es-MX">
      <body className="font-body">
        <EventBanner />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  )
}
