import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Voluntariado — Amigos del Capitán · Parque El Capitán',
  description:
    'Únete al programa Amigos del Capitán y sé parte de la recuperación del Arroyo El Capitán y el cuidado del parque.',
}

const events = [
  { day: '15', month: 'Mayo', title: 'Limpieza del Arroyo El Capitán', location: 'Acceso poniente · 7:00 AM', spots: 30 },
  { day: '02', month: 'Junio', title: 'Reforestación con vecinos', location: 'Zona de pícnic · 8:30 AM', spots: 40 },
  { day: '23', month: 'Junio', title: 'Conteo ciudadano de aves', location: 'Mirador del arroyo · 6:30 AM', spots: 20 },
  { day: '14', month: 'Julio', title: 'Taller de huerto comunitario', location: 'Plaza central · 10:00 AM', spots: 25 },
  { day: '02', month: 'Agosto', title: 'Limpieza mensual del arroyo', location: 'Acceso poniente · 7:00 AM', spots: 30 },
  { day: '16', month: 'Agosto', title: 'Monitoreo de fauna urbana', location: 'Área del arroyo · 6:00 AM', spots: 15 },
]

const howItWorks = [
  {
    step: '01',
    title: 'Regístrate',
    desc: 'Envíanos un correo a contacto@juntavecinosfuentes.com con tu nombre y la jornada a la que deseas unirte.',
  },
  {
    step: '02',
    title: 'Recibe confirmación',
    desc: 'Te enviaremos los detalles del punto de encuentro, qué llevar y el plan de actividades del día.',
  },
  {
    step: '03',
    title: 'Participa',
    desc: 'Llega a la hora indicada. Nosotros proporcionamos guantes, bolsas y herramientas. Solo trae agua y ganas.',
  },
  {
    step: '04',
    title: 'Vuelve',
    desc: 'La comunidad de Amigos del Capitán crece cada mes. Una vez que participas, el parque deja de ser solo un lugar — se vuelve tuyo.',
  },
]

export default function VoluntariadoPage() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="bg-forest-deep py-24 lg:py-32 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=60)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-forest-deep/80" />
        <div className="relative max-w-4xl mx-auto px-5 lg:px-8 text-center">
          <p className="font-body text-xs font-600 tracking-[0.2em] text-sage/80 uppercase mb-5">
            — Amigos del Capitán
          </p>
          <h1
            className="font-display font-light text-cream mb-5 leading-tight"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
          >
            Voluntariado
          </h1>
          <p className="font-body text-cream/70 text-lg max-w-2xl mx-auto leading-relaxed">
            No necesitas vivir en Fuentes del Valle para ser parte. Cualquier persona que ame este
            parque puede sumarse y hacer la diferencia.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-5 lg:px-8 py-20" aria-labelledby="como-funciona-heading">
        <h2
          id="como-funciona-heading"
          className="font-display font-light text-forest-deep text-3xl lg:text-4xl mb-12 text-center"
        >
          Cómo funciona
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {howItWorks.map((step) => (
            <div key={step.step} className="bg-cream-dark rounded-xl p-7">
              <p className="font-display text-4xl font-light text-terra/30 mb-4">{step.step}</p>
              <h3 className="font-body text-base font-700 text-forest-deep mb-2">{step.title}</h3>
              <p className="font-body text-sm text-ink-soft/75 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Events calendar */}
      <section className="bg-cream-dark py-16 lg:py-20" aria-labelledby="calendario-heading">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <h2
            id="calendario-heading"
            className="font-display font-light text-forest-deep text-3xl lg:text-4xl mb-10"
          >
            Calendario 2026
          </h2>
          <div className="space-y-0 divide-y divide-forest/10">
            {events.map((event) => (
              <div
                key={`${event.day}-${event.month}`}
                className="flex items-center gap-6 py-5"
              >
                <div className="flex-shrink-0 w-16 text-center border-r border-forest/15 pr-6">
                  <p className="font-display text-3xl font-light text-forest">{event.day}</p>
                  <p className="font-body text-xs text-ink-soft/50 uppercase tracking-wide">
                    {event.month}
                  </p>
                </div>
                <div className="flex-1">
                  <p className="font-body text-base font-600 text-forest-deep">{event.title}</p>
                  <p className="font-body text-sm text-ink-soft/60 mt-0.5">{event.location}</p>
                </div>
                <div className="hidden sm:block flex-shrink-0">
                  <span className="font-body text-xs bg-sage/20 text-moss px-3 py-1 rounded-full">
                    {event.spots} cupos
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-5 lg:px-8 py-20 text-center">
        <h2 className="font-display font-light text-forest-deep text-3xl lg:text-4xl mb-5">
          ¿Listo para ser{' '}
          <em className="italic text-moss">Amigo del Capitán?</em>
        </h2>
        <p className="font-body text-ink-soft leading-relaxed mb-8 text-lg">
          Escríbenos y con gusto te integramos a la comunidad de voluntarios. No se necesita
          experiencia previa — solo disposición y amor por los espacios naturales.
        </p>
        <a
          href="mailto:contacto@juntavecinosfuentes.com?subject=Quiero%20ser%20Amigo%20del%20Capitán"
          className="btn-primary btn-forest inline-flex text-base px-8 py-4"
        >
          Quiero unirme →
        </a>
      </section>
    </div>
  )
}
