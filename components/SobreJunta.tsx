'use client'

import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'

export default function SobreJunta() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.15 }
    )
    const els = sectionRef.current?.querySelectorAll('.animate-on-scroll')
    els?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="bg-cream py-20 lg:py-24 border-t border-forest/10"
      aria-labelledby="junta-heading"
    >
      <div className="max-w-3xl mx-auto px-5 lg:px-8 text-center">
        <p className="animate-on-scroll section-label text-moss mb-5">
          — Organización responsable
        </p>
        <h2
          id="junta-heading"
          className="animate-on-scroll animate-on-scroll-delay-1 font-display font-light text-forest-deep text-3xl lg:text-4xl mb-6 leading-tight"
        >
          Junta de Vecinos Fuentes del Valle A.C.
        </h2>
        <p className="animate-on-scroll animate-on-scroll-delay-2 font-body text-ink-soft leading-relaxed text-base lg:text-lg mb-8">
          El Parque El Capitán es cuidado y gestionado por la Junta de Vecinos Fuentes del Valle
          A.C., una asociación civil sin fines de lucro que representa a más de 9 colonias de San
          Pedro Garza García. Su trabajo abarca desde la recuperación del arroyo hasta la gestión
          de eventos comunitarios y la interlocución con autoridades municipales.
        </p>
        <a
          href="https://juntavecinosfuentes.com"
          target="_blank"
          rel="noopener noreferrer"
          className="animate-on-scroll animate-on-scroll-delay-3 inline-flex items-center gap-2 font-body text-sm font-600 text-forest hover:text-moss transition-colors border-b border-forest/30 pb-0.5 hover:border-moss"
        >
          Visita juntavecinosfuentes.com
          <ArrowUpRight size={15} strokeWidth={2} />
        </a>
      </div>
    </section>
  )
}
