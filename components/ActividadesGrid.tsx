'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const activities = [
  {
    name: 'Caminar',
    img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
    alt: 'Sendero arbolado en el parque',
    desc: 'Senderos arbolados que recorren el perímetro y cruzan el arroyo.',
  },
  {
    name: 'Correr',
    img: 'https://images.unsplash.com/photo-1486218119243-13883505764c?auto=format&fit=crop&w=800&q=80',
    alt: 'Corredor en sendero de parque al amanecer',
    desc: 'Circuitos sugeridos para corredores en horarios tempranos.',
  },
  {
    name: 'Ciclismo',
    img: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80',
    alt: 'Ciclista en ciclovía del parque',
    desc: 'Ciclovía perimetral con buffer vegetal y cruces señalizados.',
  },
  {
    name: 'Observación de aves',
    img: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=800&q=80',
    alt: 'Pájaro posado en rama con follaje de fondo',
    desc: '47 especies registradas. Trae binoculares y paciencia.',
  },
  {
    name: 'Picnic en familia',
    img: 'https://images.unsplash.com/photo-1528498033373-3c6c08e93d79?auto=format&fit=crop&w=800&q=80',
    alt: 'Familia disfrutando picnic en área verde',
    desc: 'Áreas designadas para reuniones tranquilas y respetuosas.',
  },
  {
    name: 'Voluntariado',
    img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
    alt: 'Voluntarios trabajando en área natural',
    desc: 'Jornadas mensuales de limpieza y restauración del arroyo.',
  },
]

export default function ActividadesGrid() {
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
    <section id="actividades" ref={sectionRef} className="bg-cream py-24 lg:py-32" aria-labelledby="actividades-heading">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <h2 id="actividades-heading" className="animate-on-scroll font-display font-light text-forest-deep h2-fluid mb-4">
              Lo que puedes{' '}
              <em className="italic text-moss">hacer aquí.</em>
            </h2>
            <p className="animate-on-scroll animate-on-scroll-delay-1 font-body text-ink-soft text-base lg:text-lg">
              Áreas zonificadas para que peatones, corredores, ciclistas y mascotas convivan sin conflicto.
            </p>
          </div>
          <Link
            href="/actividades"
            className="animate-on-scroll flex-shrink-0 inline-flex items-center gap-2 font-body text-sm font-600 text-moss hover:text-forest transition-colors group"
          >
            Ver guía completa
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" strokeWidth={2} />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity, i) => (
            <article
              key={activity.name}
              className={`animate-on-scroll animate-on-scroll-delay-${(i % 3) + 1} activity-card bg-cream-dark rounded-xl overflow-hidden`}
            >
              <div className="relative h-60 overflow-hidden bg-moss">
                <img src={activity.img} alt={activity.alt} className="w-full h-full object-cover card-img" loading="lazy" />
              </div>
              <div className="p-6">
                <h3 className="font-body text-base font-700 text-forest-deep mb-2">{activity.name}</h3>
                <p className="font-body text-sm text-ink-soft/75 leading-relaxed">{activity.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
