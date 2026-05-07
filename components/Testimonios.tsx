'use client'

import { useEffect, useRef } from 'react'

const testimonios = [
  {
    quote:
      'Crecí caminando por estos senderos. Ver al arroyo recuperarse es ver a la colonia recuperar su alma.',
    author: 'María Elena Torres',
    role: 'Vecina desde 1986',
  },
  {
    quote:
      'Vengo cada domingo con mis hijos. Aprendieron a identificar tres especies de aves antes que las marcas de coches.',
    author: 'Roberto Garza',
    role: 'Visitante de Cumbres',
  },
  {
    quote:
      'La primera jornada fui solo. Ahora somos cuarenta. El parque te enseña que no estás solo en esto.',
    author: 'Diego Salazar',
    role: 'Voluntario Amigos del Capitán',
  },
]

export default function Testimonios() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
    const els = sectionRef.current?.querySelectorAll('.animate-on-scroll')
    els?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="bg-forest-deep py-24 lg:py-32"
      aria-labelledby="testimonios-heading"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <h2
          id="testimonios-heading"
          className="animate-on-scroll font-display font-light text-cream h2-fluid mb-14 lg:mb-16"
        >
          Voces de{' '}
          <em className="italic text-sage">quienes</em> habitan el parque.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-cream/10 rounded-xl overflow-hidden">
          {testimonios.map((t, i) => (
            <div
              key={t.author}
              className={`animate-on-scroll animate-on-scroll-delay-${i + 1} bg-forest-deep p-8 lg:p-10 flex flex-col`}
            >
              {/* Decorative quote mark */}
              <span
                className="font-display text-6xl leading-none text-terra mb-6 select-none"
                aria-hidden="true"
              >
                "
              </span>

              <blockquote className="flex-1">
                <p className="font-display italic font-light text-cream/90 text-lg lg:text-xl leading-relaxed mb-6">
                  {t.quote}
                </p>
              </blockquote>

              {/* Divider */}
              <div className="border-t border-cream/15 mb-5" />

              <footer>
                <p className="font-body text-sm font-600 text-cream">{t.author}</p>
                <p className="font-body text-xs text-sage mt-0.5">{t.role}</p>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
