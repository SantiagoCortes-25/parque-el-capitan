'use client'

import { useEffect, useRef, useState } from 'react'

const stats = [
  { raw: '12',   target: 12,  suffix: '',  label: 'Hectáreas de área natural protegida' },
  { raw: '47',   target: 47,  suffix: '',  label: 'Especies de aves registradas' },
  { raw: '9',    target: 9,   suffix: '',  label: 'Colonias aliadas en su recuperación' },
  { raw: '500+', target: 500, suffix: '+', label: 'Voluntarios activos al año' },
]

function CounterStat({ target, suffix, label, delay = 0 }: { target: number; suffix: string; label: string; delay?: number }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true) },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    const timer = setTimeout(() => {
      const duration = 1400
      const steps = 60
      const increment = target / steps
      let current = 0
      const interval = setInterval(() => {
        current += increment
        if (current >= target) {
          setCount(target)
          clearInterval(interval)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)
      return () => clearInterval(interval)
    }, delay)
    return () => clearTimeout(timer)
  }, [started, target, delay])

  return (
    <div ref={ref} className="text-center lg:px-10 first:lg:pl-0 last:lg:pr-0">
      <p className="stat-number text-5xl lg:text-6xl xl:text-7xl text-forest mb-3" aria-label={`${target}${suffix} ${label}`}>
        {count}{suffix}
      </p>
      <p className="font-body text-sm text-ink-soft/70 leading-snug max-w-[140px] mx-auto">
        {label}
      </p>
    </div>
  )
}

export default function SobreElParque() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }) },
      { threshold: 0.12 }
    )
    const els = sectionRef.current?.querySelectorAll('.animate-on-scroll')
    els?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="sobre" ref={sectionRef} className="bg-cream py-24 lg:py-32" aria-labelledby="sobre-heading">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-16 lg:mb-20">
          <div className="animate-on-scroll">
            <h2 id="sobre-heading" className="font-display font-light text-forest-deep leading-tight h2-fluid">
              Más que un parque.{' '}
              <em className="italic text-moss">Un ecosistema vivo</em>{' '}
              en el corazón de la colonia.
            </h2>
          </div>
          <div className="animate-on-scroll animate-on-scroll-delay-2 space-y-5">
            <p className="font-body text-ink-soft leading-relaxed text-base lg:text-lg">
              El Parque El Capitán es uno de los pocos espacios verdes de San Pedro Garza García que
              conserva un arroyo natural, vegetación nativa y una historia profunda con la comunidad
              de Fuentes del Valle. Es un refugio para fauna urbana, un punto de encuentro para
              corredores, ciclistas y familias, y un recordatorio cotidiano de que la ciudad y la
              naturaleza pueden convivir.
            </p>
            <p className="font-body text-ink-soft leading-relaxed text-base lg:text-lg">
              Desde hace años, la Junta de Vecinos Fuentes del Valle —junto a más de 9 colonias
              aliadas— mantiene un programa de monitoreo y recuperación del Arroyo El Capitán,
              jornadas de limpieza, y acciones educativas que buscan que cada visitante se vuelva
              corresponsable del cuidado del espacio.
            </p>
          </div>
        </div>

        <div className="animate-on-scroll border-t border-forest/15 mb-16 lg:mb-20" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-forest/15">
          {stats.map((stat, i) => (
            <CounterStat key={stat.label} target={stat.target} suffix={stat.suffix} label={stat.label} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  )
}
