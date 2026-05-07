'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const commitments = [
  { id: '01', emoji: '🌲', title: 'Llévate tu basura', desc: 'Lo que entra contigo, sale contigo. Si no hay bote cerca, guárdalo hasta encontrar uno.' },
  { id: '02', emoji: '🐦', title: 'Respeta la fauna', desc: 'No alimentes, no toques, no persigas. Observar a distancia es la forma más profunda de admirar.' },
  { id: '03', emoji: '💧', title: 'Cuida el arroyo', desc: 'No tires nada al agua. El Arroyo El Capitán es un ecosistema vivo en proceso de recuperación.' },
  { id: '04', emoji: '👣', title: 'Comparte el espacio', desc: 'Peatones, corredores, ciclistas y mascotas conviven aquí. Una sonrisa y un "permiso" hacen la diferencia.' },
  { id: '05', emoji: '🌬️', title: 'Llega en bici o caminando', desc: 'El estacionamiento es limitado y los vecinos lo necesitan. Si puedes, deja el coche en casa.' },
  { id: '06', emoji: '🤝', title: 'Sé parte del cuidado', desc: 'Únete a una jornada de limpieza, adopta un árbol o difunde estas reglas. El parque es de quien lo cuida.' },
]

export default function VisitaResponsable() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }) },
      { threshold: 0.08 }
    )
    const els = sectionRef.current?.querySelectorAll('.animate-on-scroll')
    els?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="visita-responsable" ref={sectionRef} className="bg-cream-dark py-24 lg:py-32" aria-labelledby="visita-heading">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <p className="animate-on-scroll section-label text-terra mb-4">— Visita responsable</p>
            <h2 id="visita-heading" className="animate-on-scroll animate-on-scroll-delay-1 font-display font-light text-forest-deep h2-fluid mb-6">
              Compromisos del visitante.
            </h2>
            <p className="animate-on-scroll animate-on-scroll-delay-2 font-body text-ink-soft leading-relaxed text-base lg:text-lg">
              El Capitán existe porque alguien lo cuida. Cuando lo visitas te vuelves parte de ese cuidado.
            </p>
          </div>
          <Link
            href="/visita"
            className="animate-on-scroll flex-shrink-0 inline-flex items-center gap-2 font-body text-sm font-600 text-moss hover:text-forest transition-colors group"
          >
            Planea tu visita
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" strokeWidth={2} />
          </Link>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-forest/10 border border-forest/10 rounded-xl overflow-hidden mb-10">
          {commitments.map((c, i) => (
            <div key={c.id} className={`animate-on-scroll animate-on-scroll-delay-${(i % 3) + 1} bg-cream p-8 lg:p-10`}>
              <div className="flex items-start gap-4 mb-4">
                <span className="font-display text-xs text-terra/50 font-light tracking-widest mt-1">{c.id}</span>
                <span className="text-2xl" aria-hidden="true">{c.emoji}</span>
              </div>
              <h3 className="font-body text-base font-700 text-forest-deep mb-2">{c.title}</h3>
              <p className="font-body text-sm text-ink-soft/75 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>

        {/* Callout */}
        <blockquote className="animate-on-scroll bg-forest-deep rounded-xl px-8 lg:px-12 py-10 lg:py-12">
          <p className="font-display italic font-light text-cream text-xl lg:text-2xl xl:text-3xl leading-snug mb-5">
            "Un parque sin reglas no es libertad. Es desgaste."
          </p>
          <footer className="font-body text-sm text-sage">— Junta de Vecinos Fuentes del Valle</footer>
        </blockquote>
      </div>
    </section>
  )
}
