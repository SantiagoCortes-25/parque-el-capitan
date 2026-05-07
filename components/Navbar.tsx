'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Sprout } from 'lucide-react'

const navLinks = [
  { label: 'El Parque', href: '/' },
  { label: 'El Arroyo', href: '/arroyo' },
  { label: 'Visita', href: '/visita' },
  { label: 'Actividades', href: '/actividades' },
  { label: 'Voluntariado', href: '/voluntariado' },
  { label: 'Contacto', href: '/contacto' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setIsOpen(false) }, [pathname])

  const textColor = isScrolled || !isHome ? 'text-ink-soft' : 'text-cream'
  const logoColor = isScrolled || !isHome ? 'text-forest' : 'text-cream'
  const logoTextColor = isScrolled || !isHome ? 'text-forest-deep' : 'text-cream'

  return (
    <header className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || !isHome ? 'nav-scrolled' : 'nav-transparent'}`}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-[70px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" aria-label="Parque El Capitán — inicio">
            <span className={`transition-colors duration-300 ${logoColor}`}>
              <Sprout size={22} strokeWidth={1.5} />
            </span>
            <span className={`font-display text-xl font-normal tracking-tight transition-colors duration-300 ${logoTextColor}`}>
              El Capitán
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navegación principal">
            {navLinks.map((link) => {
              const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-body text-sm font-500 transition-colors duration-300 hover:opacity-70 ${textColor} ${isActive ? 'border-b border-current pb-0.5' : ''}`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <Link
              href="/voluntariado"
              className={`btn-primary text-sm transition-all duration-300 ${isScrolled || !isHome ? 'btn-forest-outline' : 'border border-cream/60 text-cream hover:bg-cream/10'}`}
            >
              Hazte Amigo
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className={`lg:hidden p-1.5 rounded transition-colors duration-300 ${isScrolled || !isHome ? 'text-forest' : 'text-cream'}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu-enter bg-cream border-t border-cream-dark lg:hidden ${isOpen ? 'mobile-menu-open' : ''}`}>
        <nav className="flex flex-col px-5 py-4 gap-1" aria-label="Menú móvil">
          {navLinks.map((link) => {
            const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`py-3 font-body text-sm font-medium border-b border-cream-dark last:border-0 transition-colors ${isActive ? 'text-forest font-600' : 'text-ink-soft hover:text-forest'}`}
              >
                {link.label}
              </Link>
            )
          })}
          <Link href="/voluntariado" className="mt-3 btn-primary btn-forest text-center justify-center">
            Hazte Amigo
          </Link>
        </nav>
      </div>
    </header>
  )
}
