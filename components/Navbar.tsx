'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Sprout } from 'lucide-react'

const navLinks = [
  { label: 'El Parque', href: '#sobre' },
  { label: 'El Arroyo', href: '#arroyo' },
  { label: 'Visita Responsable', href: '#visita-responsable' },
  { label: 'Actividades', href: '#actividades' },
  { label: 'Voluntariado', href: '#voluntariado' },
  { label: 'Contacto', href: '/contacto' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setIsOpen(false)
    if (href.startsWith('#')) {
      const el = document.querySelector(href)
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 70
        window.scrollTo({ top: y, behavior: 'smooth' })
      }
    }
  }

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'nav-scrolled' : 'nav-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-[70px]">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            aria-label="Parque El Capitán — inicio"
          >
            <span
              className={`transition-colors duration-300 ${
                isScrolled ? 'text-forest' : 'text-cream'
              }`}
            >
              <Sprout size={22} strokeWidth={1.5} />
            </span>
            <span
              className={`font-display text-xl font-normal tracking-tight transition-colors duration-300 ${
                isScrolled ? 'text-forest-deep' : 'text-cream'
              }`}
            >
              El Capitán
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navegación principal">
            {navLinks.map((link) =>
              link.href.startsWith('#') ? (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`font-body text-sm font-500 transition-colors duration-300 hover:opacity-70 ${
                    isScrolled ? 'text-ink-soft' : 'text-cream'
                  }`}
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-body text-sm font-500 transition-colors duration-300 hover:opacity-70 ${
                    isScrolled ? 'text-ink-soft' : 'text-cream'
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <a
              href="#voluntariado"
              onClick={(e) => { e.preventDefault(); handleNavClick('#voluntariado') }}
              className={`btn-primary text-sm transition-all duration-300 ${
                isScrolled
                  ? 'btn-forest-outline'
                  : 'border border-cream/60 text-cream hover:bg-cream/10'
              }`}
            >
              Hazte Amigo
            </a>
          </div>

          {/* Hamburger */}
          <button
            className={`lg:hidden p-1.5 rounded transition-colors duration-300 ${
              isScrolled ? 'text-forest' : 'text-cream'
            }`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`mobile-menu-enter bg-cream border-t border-cream-dark lg:hidden ${
          isOpen ? 'mobile-menu-open' : ''
        }`}
      >
        <nav className="flex flex-col px-5 py-4 gap-1" aria-label="Menú móvil">
          {navLinks.map((link) =>
            link.href.startsWith('#') ? (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-left py-3 font-body text-sm font-medium text-ink-soft hover:text-forest border-b border-cream-dark last:border-0 transition-colors"
              >
                {link.label}
              </button>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="py-3 font-body text-sm font-medium text-ink-soft hover:text-forest border-b border-cream-dark last:border-0 transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
          <a
            href="#voluntariado"
            onClick={(e) => { e.preventDefault(); handleNavClick('#voluntariado') }}
            className="mt-3 btn-primary btn-forest text-center justify-center"
          >
            Hazte Amigo
          </a>
        </nav>
      </div>
    </header>
  )
}
