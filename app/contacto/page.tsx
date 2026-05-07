import type { Metadata } from 'next'
import { Mail, MapPin, Clock, Instagram, Facebook, ExternalLink } from 'lucide-react'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contacto — Parque El Capitán',
  description:
    'Contáctanos para sumarte al voluntariado, reportar un problema en el parque o conocer más sobre el programa Amigos del Capitán.',
}

export default function ContactoPage() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="bg-forest py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
          <h1
            className="font-display font-light text-cream mb-4 leading-tight"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
          >
            Contáctanos
          </h1>
          <p className="font-body text-cream/70 text-lg max-w-xl mx-auto leading-relaxed">
            ¿Tienes preguntas, quieres sumarte al voluntariado, o necesitas reportar algo?
            Estamos aquí.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-5xl mx-auto px-5 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact info */}
          <div>
            <h2 className="font-display font-light text-forest-deep text-2xl lg:text-3xl mb-8">
              Información de contacto
            </h2>

            <ul className="space-y-6 mb-10">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-sage/15 flex items-center justify-center flex-shrink-0">
                  <Mail size={18} className="text-moss" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-body text-xs text-ink-soft/50 uppercase tracking-wide mb-1">
                    Correo electrónico
                  </p>
                  <a
                    href="mailto:contacto@juntavecinosfuentes.com"
                    className="font-body text-sm font-600 text-forest hover:text-moss transition-colors"
                  >
                    contacto@juntavecinosfuentes.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-sage/15 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-moss" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-body text-xs text-ink-soft/50 uppercase tracking-wide mb-1">
                    Ubicación
                  </p>
                  <p className="font-body text-sm text-ink-soft">
                    Fuentes del Valle, San Pedro Garza García,
                    <br />
                    Nuevo León, México
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-sage/15 flex items-center justify-center flex-shrink-0">
                  <Clock size={18} className="text-moss" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-body text-xs text-ink-soft/50 uppercase tracking-wide mb-1">
                    Horario del parque
                  </p>
                  <p className="font-body text-sm text-ink-soft">
                    Todos los días · 5:00 AM – 10:00 PM
                  </p>
                </div>
              </li>
            </ul>

            {/* Social */}
            <div className="border-t border-forest/10 pt-8">
              <p className="font-body text-xs text-ink-soft/50 uppercase tracking-wide mb-4">
                Redes sociales
              </p>
              <div className="flex gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-forest/15 hover:bg-cream-dark transition-colors font-body text-sm text-ink-soft hover:text-forest"
                >
                  <Instagram size={16} strokeWidth={1.5} />
                  Instagram
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-forest/15 hover:bg-cream-dark transition-colors font-body text-sm text-ink-soft hover:text-forest"
                >
                  <Facebook size={16} strokeWidth={1.5} />
                  Facebook
                </a>
              </div>
            </div>

            {/* Junta link */}
            <div className="mt-8 p-5 bg-cream-dark rounded-xl">
              <p className="font-body text-sm text-ink-soft mb-3">
                El parque es gestionado por la Junta de Vecinos Fuentes del Valle A.C.
              </p>
              <a
                href="https://juntavecinosfuentes.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-sm font-600 text-forest hover:text-moss transition-colors"
              >
                juntavecinosfuentes.com
                <ExternalLink size={13} strokeWidth={2} />
              </a>
            </div>
          </div>

          {/* Contact form (client component) */}
          <div>
            <h2 className="font-display font-light text-forest-deep text-2xl lg:text-3xl mb-8">
              Envíanos un mensaje
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  )
}
