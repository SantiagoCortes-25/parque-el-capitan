'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'

const noticias = [
  {
    tag: 'Conservación',
    tagColor: 'bg-sage/20 text-moss',
    date: '28 Abr 2026',
    title: 'El arroyo registra su mayor caudal en 5 años tras las lluvias de temporada',
    excerpt:
      'El monitoreo ciudadano documenta el regreso de especies acuáticas que no se veían desde 2019. Un logro del trabajo colectivo.',
    img: 'https://images.unsplash.com/photo-1574482620811-1aa16ffe3c82?auto=format&fit=crop&w=600&q=70',
  },
  {
    tag: 'Comunidad',
    tagColor: 'bg-terra/15 text-terra',
    date: '14 Abr 2026',
    title: 'Más de 120 vecinos participaron en la jornada de reforestación de abril',
    excerpt:
      'Se plantaron 340 árboles nativos entre encinos y huizaches. La jornada fue la más concurrida desde la fundación del programa.',
    img: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=600&q=70',
  },
  {
    tag: 'Fauna',
    tagColor: 'bg-forest/10 text-forest',
    date: '3 Abr 2026',
    title: 'Nuevo conteo registra 47 especies de aves residentes y migratorias en el parque',
    excerpt:
      'El censo de primavera, coordinado con ornitólogos del ITESM, confirma al parque como corredor biológico clave en la zona metropolitana.',
    img: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=600&q=70',
  },
]

export default function Novedades() {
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
    <section ref={sectionRef} className="bg-cream py-20 lg:py-28" aria-labelledby="novedades-heading">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-end justify-between mb-12 animate-on-scroll">
          <div>
            <p className="section-label text-moss mb-2">— Novedades</p>
            <h2 id="novedades-heading" className="font-display font-light text-forest-deep" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
              Lo que está pasando en el parque
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {noticias.map((noticia, i) => (
            <article
              key={noticia.title}
              className={`noticia-card group bg-white rounded-2xl overflow-hidden animate-on-scroll animate-on-scroll-delay-${i + 1}`}
            >
              <div className="overflow-hidden h-48">
                <img
                  src={noticia.img}
                  alt={noticia.title}
                  className="noticia-img w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`font-body text-xs font-600 px-2.5 py-1 rounded-full ${noticia.tagColor}`}>
                    {noticia.tag}
                  </span>
                  <span className="font-body text-xs text-ink-soft/40">{noticia.date}</span>
                </div>
                <h3 className="font-body text-base font-700 text-forest-deep leading-snug mb-3 group-hover:text-moss transition-colors">
                  {noticia.title}
                </h3>
                <p className="font-body text-sm text-ink-soft/70 leading-relaxed mb-5">
                  {noticia.excerpt}
                </p>
                <span className="inline-flex items-center gap-1.5 font-body text-xs font-600 text-moss group-hover:gap-2.5 transition-all">
                  Leer más <ArrowRight size={13} strokeWidth={2} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
