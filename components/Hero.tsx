'use client'

import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const scrollToContent = () => {
    const el = document.querySelector('#quick-info')
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 70
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[600px] flex items-end overflow-hidden bg-forest-deep"
      aria-label="Bienvenida al Parque El Capitán"
    >
      {/* Background image with Ken Burns */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2000&q=85"
          alt="Bosque del Parque El Capitán con rayos de luz filtrados entre los árboles"
          className="w-full h-full object-cover ken-burns"
          loading="eager"
          fetchPriority="high"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(20,33,25,0.45) 0%, rgba(20,33,25,0.7) 50%, rgba(20,33,25,0.88) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 lg:px-8 pb-20 lg:pb-24">
        {/* Pre-title */}
        <p className="hero-pretitle font-body text-xs font-600 tracking-[0.2em] text-cream/70 uppercase mb-6">
          Fuentes del Valle · San Pedro Garza García
        </p>

        {/* H1 */}
        <h1 className="hero-h1 font-display text-cream mb-6">
          <span className="block h1-fluid">Parque</span>
          <span className="block h1-fluid italic" style={{ color: 'var(--sage)' }}>
            El Capitán
          </span>
        </h1>

        {/* Subline */}
        <p className="hero-sub font-display italic font-light text-cream/80 text-lg lg:text-xl max-w-xl mb-10 leading-relaxed">
          Un refugio natural en medio de la ciudad, sostenido por la mano de quienes lo cuidan.
        </p>

        {/* CTAs */}
        <div className="hero-ctas flex flex-wrap gap-4">
          <button
            onClick={() => {
              const el = document.querySelector('#sobre')
              if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' })
            }}
            className="btn-primary btn-cream"
          >
            Conoce el parque
          </button>
          <button
            onClick={() => {
              const el = document.querySelector('#visita-responsable')
              if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' })
            }}
            className="btn-primary btn-outline-cream"
          >
            Visita responsable
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToContent}
        className="hero-scroll-indicator absolute bottom-8 right-8 flex flex-col items-center gap-2 text-cream/60 hover:text-cream transition-colors z-10"
        aria-label="Desplázate hacia abajo"
      >
        <span className="font-body text-xs tracking-widest uppercase">Descubre</span>
        <div className="scroll-bounce">
          <ChevronDown size={20} strokeWidth={1.5} />
        </div>
      </button>
    </section>
  )
}
