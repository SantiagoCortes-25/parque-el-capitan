'use client'

import { useState } from 'react'
import Link from 'next/link'
import { X, CalendarDays } from 'lucide-react'

export default function EventBanner() {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null

  return (
    <div className="w-full bg-terra/95 text-cream py-2.5 px-5 flex items-center justify-center gap-4 relative" role="banner">
      <CalendarDays size={15} strokeWidth={1.5} className="flex-shrink-0 opacity-80" />
      <p className="font-body text-xs sm:text-sm text-center leading-snug">
        <span className="font-600">Próximo evento:</span>{' '}
        Limpieza del Arroyo El Capitán · 15 de Mayo · 7:00 AM
        <Link
          href="/voluntariado"
          className="ml-3 underline underline-offset-2 font-600 hover:no-underline whitespace-nowrap"
        >
          Registrarse →
        </Link>
      </p>
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-cream/10 transition-colors text-cream/60 hover:text-cream"
        aria-label="Cerrar aviso"
      >
        <X size={14} strokeWidth={2} />
      </button>
    </div>
  )
}
