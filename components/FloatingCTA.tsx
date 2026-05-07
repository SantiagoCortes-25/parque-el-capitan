'use client'

import { useEffect, useState } from 'react'
import { X, Sprout } from 'lucide-react'
import Link from 'next/link'

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (!dismissed) setVisible(window.scrollY > 600)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [dismissed])

  if (dismissed || !visible) return null

  return (
    <div
      className="floating-cta fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-forest text-cream rounded-2xl shadow-2xl px-5 py-3.5"
      role="complementary"
      aria-label="Únete al voluntariado"
    >
      <div className="w-8 h-8 rounded-full bg-sage/25 flex items-center justify-center flex-shrink-0">
        <Sprout size={15} strokeWidth={1.5} className="text-sage" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-body text-xs text-cream/60 leading-none mb-0.5">Amigos del Capitán</p>
        <Link
          href="/voluntariado"
          className="font-body text-sm font-700 text-cream hover:text-sage transition-colors whitespace-nowrap"
        >
          Hazte Amigo →
        </Link>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="ml-1 p-1 rounded-lg hover:bg-cream/10 transition-colors text-cream/50 hover:text-cream"
        aria-label="Cerrar"
      >
        <X size={14} strokeWidth={2} />
      </button>
    </div>
  )
}
