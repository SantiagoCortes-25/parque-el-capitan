'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'

export default function ArroyoSection() {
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
      id="arroyo"
      ref={sectionRef}
      className="bg-forest-deep"
      aria-labelledby="arroyo-heading"
    >
      <div className="grid lg:grid-cols-2 min-h-[560px] lg:min-h-[640px]">
        {/* Photo */}
        <div className="relative h-72 lg:h-auto overflow-hidden bg-moss">
          <img
            src="https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?auto=format&fit=crop&w=1000&q=80"
            alt="El Arroyo El Capitán, corriente de agua natural entre vegetación"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-forest-deep/20" />
        </div>

        {/* Text */}
        <div className="flex items-center px-8 lg:px-16 py-16 lg:py-20">
          <div className="max-w-lg">
            <p className="animate-on-scroll section-label text-sage mb-4">— El arroyo</p>

            <h2
              id="arroyo-heading"
              className="animate-on-scroll animate-on-scroll-delay-1 font-display font-light text-cream h2-fluid mb-8 leading-tight"
            >
              Un arroyo que{' '}
              <em className="italic text-sage">cuenta una historia.</em>
            </h2>

            <div className="animate-on-scroll animate-on-scroll-delay-2 space-y-5 mb-10">
              <p className="font-body text-cream/75 leading-relaxed">
                El Arroyo El Capitán fue durante décadas un símbolo de la colonia. Con el
                crecimiento urbano vinieron contaminación, residuos arrastrados desde calles
                aledañas, y la pérdida de la fauna que lo habitaba.
              </p>
              <p className="font-body text-cream/75 leading-relaxed">
                Hoy, gracias al monitoreo ciudadano, las jornadas mensuales de recuperación y la
                alianza con autoridades de Agua y Drenaje, el arroyo está volviendo. Cada limpieza
                es un paso. Cada visita responsable, también.
              </p>
            </div>

            <button
              onClick={() => {
                const el = document.querySelector('#voluntariado')
                if (el) {
                  const y = el.getBoundingClientRect().top + window.scrollY - 70
                  window.scrollTo({ top: y, behavior: 'smooth' })
                }
              }}
              className="animate-on-scroll animate-on-scroll-delay-3 inline-flex items-center gap-2 font-body text-sm font-600 text-sage hover:text-cream transition-colors group"
            >
              Únete a la próxima jornada
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
                strokeWidth={2}
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
