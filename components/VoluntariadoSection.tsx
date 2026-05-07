'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const events = [
  { day: '15', month: 'Mayo',  title: 'Limpieza del Arroyo El Capitán', location: 'Acceso poniente · 7:00 AM' },
  { day: '02', month: 'Junio', title: 'Reforestación con vecinos',       location: 'Zona de pícnic · 8:30 AM' },
  { day: '23', month: 'Junio', title: 'Conteo ciudadano de aves',        location: 'Mirador del arroyo · 6:30 AM' },
  { day: '14', month: 'Julio', title: 'Taller de huerto comunitario',    location: 'Plaza central · 10:00 AM' },
]

export default function VoluntariadoSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }) },
      { threshold: 0.1 }
    )
    const els = sectionRef.current?.querySelectorAll('.animate-on-scroll')
    els?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="voluntariado" ref={sectionRef} className="bg-cream-dark py-24 lg:py-32" aria-labelledby="voluntariado-heading">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left: Pitch */}
          <div>
            <p className="animate-on-scroll section-label text-terra mb-4">— Amigos del Capitán</p>
            <h2 id="voluntariado-heading" className="animate-on-scroll animate-on-scroll-delay-1 font-display font-light text-forest-deep h2-fluid mb-6">
              Sé parte de quienes{' '}
              <em className="italic text-moss">cuidan</em> este lugar.
            </h2>
            <p className="animate-on-scroll animate-on-scroll-delay-2 font-body text-ink-soft leading-relaxed text-base lg:text-lg mb-8">
              No necesitas vivir en Fuentes del Valle para ser parte. Cualquier persona que ame este
              parque puede sumarse: vecino, visitante frecuente, estudiante, o alguien que pase los domingos.
            </p>
            <div className="animate-on-scroll animate-on-scroll-delay-3 flex flex-col sm:flex-row gap-4">
              <a
                href="mailto:contacto@juntavecinosfuentes.com?subject=Quiero%20ser%20Amigo%20del%20Capitán"
                className="btn-primary btn-forest inline-flex"
              >
                Quiero ser miembro
              </a>
              <Link
                href="/voluntariado"
                className="inline-flex items-center gap-2 font-body text-sm font-600 text-moss hover:text-forest transition-colors group self-center"
              >
                Ver calendario completo
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" strokeWidth={2} />
              </Link>
            </div>
          </div>

          {/* Right: Events */}
          <div>
            <h3 className="animate-on-scroll font-body text-sm font-600 text-ink-soft/50 tracking-widest uppercase mb-6">
              Próximas actividades
            </h3>
            <ul className="space-y-0" role="list" aria-label="Próximas actividades del parque">
              {events.map((event, i) => (
                <li
                  key={`${event.day}-${event.month}`}
                  className={`animate-on-scroll animate-on-scroll-delay-${i + 1} flex items-start gap-5 py-5 border-b border-forest/15 last:border-0`}
                >
                  <div className="flex-shrink-0 w-14 text-center border-r border-forest/15 pr-5">
                    <p className="stat-number text-3xl text-forest">{event.day}</p>
                    <p className="font-body text-xs text-ink-soft/50 uppercase tracking-wide mt-0.5">{event.month}</p>
                  </div>
                  <div>
                    <p className="font-body text-sm font-600 text-forest-deep mb-1">{event.title}</p>
                    <p className="font-body text-xs text-ink-soft/60">{event.location}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="animate-on-scroll mt-6 font-body text-xs text-ink-soft/50">
              Actividades sujetas a cambios.{' '}
              <a href="https://juntavecinosfuentes.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-forest transition-colors">
                Confirma en la Junta de Vecinos.
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
