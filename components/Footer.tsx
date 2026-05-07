'use client'

import { Sprout, Instagram, Facebook, Mail, MapPin, Clock } from 'lucide-react'
import Link from 'next/link'

const navLinks = [
  { label: 'El Parque', href: '/#sobre' },
  { label: 'El Arroyo', href: '/#arroyo' },
  { label: 'Visita Responsable', href: '/#visita-responsable' },
  { label: 'Actividades', href: '/#actividades' },
  { label: 'Voluntariado', href: '/#voluntariado' },
  { label: 'Contacto', href: '/contacto' },
]

export default function Footer() {
  return (
    <footer id="footer" className="bg-ink text-cream/70" aria-label="Pie de página">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 mb-14">
          {/* Left: Logo + Newsletter */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <Sprout size={20} strokeWidth={1.5} className="text-sage" />
              <span className="font-display text-xl text-cream font-normal">El Capitán</span>
            </div>
            <p className="font-body text-sm leading-relaxed mb-6 text-cream/60">
              Un espacio natural vivo en Fuentes del Valle, sostenido por quienes lo cuidan.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
              aria-label="Suscripción al boletín"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Correo electrónico
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="tu@correo.com"
                required
                className="flex-1 px-4 py-2.5 rounded-lg bg-ink-soft border border-cream/10 text-cream placeholder:text-cream/30 font-body text-sm focus:outline-none focus:border-sage transition-colors"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-lg bg-forest hover:bg-moss text-cream font-body text-sm font-600 transition-colors whitespace-nowrap"
              >
                Suscribirse
              </button>
            </form>
          </div>

          {/* Center: Nav links */}
          <nav aria-label="Navegación secundaria">
            <h3 className="font-body text-xs font-600 tracking-widest uppercase text-cream/40 mb-5">
              Navegar
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-cream/60 hover:text-cream transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Contact */}
          <div>
            <h3 className="font-body text-xs font-600 tracking-widest uppercase text-cream/40 mb-5">
              Contacto
            </h3>
            <ul className="space-y-4 mb-6">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-sage mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                <span className="font-body text-sm text-cream/60">
                  Fuentes del Valle, San Pedro Garza García, Nuevo León, México
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={15} className="text-sage flex-shrink-0" strokeWidth={1.5} />
                <span className="font-body text-sm text-cream/60">
                  Todos los días · 5:00 AM – 10:00 PM
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-sage flex-shrink-0" strokeWidth={1.5} />
                <a
                  href="mailto:contacto@juntavecinosfuentes.com"
                  className="font-body text-sm text-cream/60 hover:text-cream transition-colors"
                >
                  contacto@juntavecinosfuentes.com
                </a>
              </li>
            </ul>

            {/* Social */}
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-ink-soft hover:bg-forest text-cream/50 hover:text-cream transition-all"
                aria-label="Instagram del parque"
              >
                <Instagram size={18} strokeWidth={1.5} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-ink-soft hover:bg-forest text-cream/50 hover:text-cream transition-all"
                aria-label="Facebook del parque"
              >
                <Facebook size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-body text-xs text-cream/30">
            © 2026 Junta de Vecinos Fuentes del Valle A.C. · Parque El Capitán
          </p>
          <div className="flex gap-5">
            <Link
              href="/contacto"
              className="font-body text-xs text-cream/30 hover:text-cream/60 transition-colors"
            >
              Aviso de privacidad
            </Link>
            <a
              href="https://juntavecinosfuentes.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs text-cream/30 hover:text-cream/60 transition-colors"
            >
              juntavecinosfuentes.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
