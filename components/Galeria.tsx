'use client'

import { useEffect, useRef } from 'react'

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=75',
    alt: 'Sendero entre árboles del parque',
    caption: 'Sendero principal',
    span: 'row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=600&q=75',
    alt: 'Luz del sol filtrándose por el follaje',
    caption: 'Amanecer en el parque',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=75',
    alt: 'Bosque urbano en la mañana',
    caption: 'Área arbolada',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1574482620811-1aa16ffe3c82?auto=format&fit=crop&w=800&q=75',
    alt: 'Arroyo El Capitán con vegetación verde',
    caption: 'Arroyo El Capitán',
    span: 'row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=600&q=75',
    alt: 'Jornada de voluntariado en el parque',
    caption: 'Voluntariado comunitario',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1416339442236-8ceb164046f8?auto=format&fit=crop&w=600&q=75',
    alt: 'Vista del parque al atardecer',
    caption: 'Atardecer en El Capitán',
    span: '',
  },
]

export default function Galeria() {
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
    <section ref={sectionRef} className="bg-cream-dark py-20 lg:py-24" aria-label="Galería fotográfica del parque">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-end justify-between mb-10 animate-on-scroll">
          <div>
            <p className="section-label text-moss mb-2">— Galería</p>
            <h2 className="font-display font-light text-forest-deep" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
              El parque en imágenes
            </h2>
          </div>
          <p className="hidden md:block font-body text-sm text-ink-soft/60 max-w-[240px] text-right leading-relaxed">
            Cada rincón cuenta una historia de comunidad y naturaleza.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-[200px_200px_200px] md:grid-rows-[260px_260px] gap-3">
          {photos.map((photo, i) => (
            <div
              key={photo.src}
              className={`galeria-item relative overflow-hidden rounded-xl animate-on-scroll animate-on-scroll-delay-${Math.min(i + 1, 6)} ${photo.span}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="galeria-img w-full h-full object-cover"
              />
              <div className="galeria-caption absolute inset-0 bg-forest-deep/0 flex items-end p-4 transition-all duration-400">
                <span className="galeria-caption-text font-body text-xs font-600 text-cream tracking-wide uppercase opacity-0 translate-y-2 transition-all duration-300">
                  {photo.caption}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
