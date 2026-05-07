'use client'

const tiles = [
  { emoji: '📍', label: 'Cómo llegar', href: '#sobre' },
  { emoji: '🕐', label: 'Horarios', href: '#footer' },
  { emoji: '🐕', label: 'Mascotas', href: '#visita-responsable' },
  { emoji: '🚲', label: 'Ciclismo', href: '#actividades' },
  { emoji: '🌿', label: 'El Arroyo', href: '#arroyo' },
  { emoji: '🤝', label: 'Voluntariado', href: '#voluntariado' },
]

export default function QuickInfo() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href)
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 70
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  return (
    <section
      id="quick-info"
      className="bg-forest-deep py-4 overflow-x-auto no-scrollbar"
      aria-label="Accesos rápidos"
    >
      <div className="flex gap-px min-w-max mx-auto max-w-7xl px-4 lg:px-0 lg:justify-center">
        {tiles.map((tile) => (
          <button
            key={tile.href}
            onClick={() => handleClick(tile.href)}
            className="flex flex-col items-center gap-1.5 px-6 py-4 text-cream/70 hover:text-cream hover:bg-forest/60 transition-all duration-200 min-w-[100px] rounded-sm"
          >
            <span className="text-xl" aria-hidden="true">
              {tile.emoji}
            </span>
            <span className="font-body text-xs font-500 whitespace-nowrap tracking-wide">
              {tile.label}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
