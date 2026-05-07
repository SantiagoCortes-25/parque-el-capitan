import type { Metadata } from 'next'
import { Clock, MapPin, Car, Dog, ChevronDown } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Visita el Parque — Parque El Capitán',
  description:
    'Horarios, cómo llegar, reglas del parque, política de mascotas y preguntas frecuentes sobre el Parque El Capitán en Fuentes del Valle.',
}

const faqs = [
  {
    q: '¿El parque tiene costo de entrada?',
    a: 'No. El Parque El Capitán es un espacio público de acceso libre y gratuito para todos los visitantes.',
  },
  {
    q: '¿Puedo llevar a mi perro?',
    a: 'Sí, las mascotas son bienvenidas en áreas designadas, siempre con correa. Por favor recoge siempre los desechos de tu mascota.',
  },
  {
    q: '¿Hay baños disponibles?',
    a: 'Hay sanitarios cerca de la plaza central y del acceso poniente. Están disponibles durante el horario del parque.',
  },
  {
    q: '¿Puedo hacer una fogata o parrillada?',
    a: 'No están permitidas las fogatas ni parrilladas al interior del parque, para proteger la vegetación y la fauna.',
  },
  {
    q: '¿Hay estacionamiento?',
    a: 'El estacionamiento disponible en la colonia es muy limitado. Recomendamos encarecidamente llegar caminando, en bicicleta o en transporte público / servicio de viaje compartido.',
  },
  {
    q: '¿Puedo organizar un evento en el parque?',
    a: 'Para eventos organizados o de grupos grandes, es necesario coordinar previamente con la Junta de Vecinos Fuentes del Valle. Escríbenos a contacto@juntavecinosfuentes.com.',
  },
]

const rules = [
  { emoji: '🌲', title: 'Llévate tu basura', desc: 'Lo que entra contigo, sale contigo. Usa los contenedores disponibles o guarda los residuos hasta encontrar uno.' },
  { emoji: '🐦', title: 'Respeta la fauna', desc: 'No alimentes, no toques, no persigas a los animales. Obsérvalos a distancia y con respeto.' },
  { emoji: '💧', title: 'Cuida el arroyo', desc: 'No tires nada al agua. El Arroyo El Capitán está en proceso de recuperación. Tu colaboración es fundamental.' },
  { emoji: '👣', title: 'Comparte el espacio', desc: 'Peatones, corredores, ciclistas y mascotas conviven aquí. Sé considerado y anuncia tu paso.' },
  { emoji: '🌬️', title: 'Llega en bici o caminando', desc: 'El estacionamiento es limitado y pertenece a los vecinos. Privilegia el transporte activo o compartido.' },
  { emoji: '🤝', title: 'Sé parte del cuidado', desc: 'Únete a una jornada de limpieza, reporta daños o difunde las reglas del parque en tu comunidad.' },
]

export default function VisitaPage() {
  return (
    <div className="bg-cream">
      {/* Page Hero */}
      <section
        className="relative bg-forest-deep py-24 lg:py-32 overflow-hidden"
        aria-labelledby="visita-page-heading"
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=60)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/80 to-forest-deep/95" />
        <div className="relative max-w-4xl mx-auto px-5 lg:px-8 text-center">
          <p className="font-body text-xs font-600 tracking-[0.2em] text-sage/80 uppercase mb-5">
            — Planea tu visita
          </p>
          <h1
            id="visita-page-heading"
            className="font-display font-light text-cream mb-6 leading-tight"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
          >
            Visita el Parque
          </h1>
          <p className="font-body text-cream/70 text-lg max-w-xl mx-auto leading-relaxed">
            Todo lo que necesitas saber para disfrutar el Parque El Capitán con respeto y
            responsabilidad.
          </p>
        </div>
      </section>

      {/* Quick cards */}
      <section className="max-w-5xl mx-auto px-5 lg:px-8 -mt-8 mb-20" aria-label="Información esencial">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: <Clock size={22} strokeWidth={1.5} />,
              label: 'Horarios',
              value: 'Todos los días',
              sub: '5:00 AM – 10:00 PM',
            },
            {
              icon: <MapPin size={22} strokeWidth={1.5} />,
              label: 'Ubicación',
              value: 'Fuentes del Valle',
              sub: 'San Pedro Garza García, N.L.',
            },
            {
              icon: <Car size={22} strokeWidth={1.5} />,
              label: 'Estacionamiento',
              value: 'Muy limitado',
              sub: 'Llega en bici o a pie',
            },
            {
              icon: <Dog size={22} strokeWidth={1.5} />,
              label: 'Mascotas',
              value: 'Bienvenidas',
              sub: 'Con correa, en áreas designadas',
            },
          ].map((card) => (
            <div
              key={card.label}
              className="bg-white rounded-xl p-6 shadow-sm border border-cream-dark"
            >
              <div className="text-moss mb-3">{card.icon}</div>
              <p className="font-body text-xs text-ink-soft/50 uppercase tracking-wide mb-1">
                {card.label}
              </p>
              <p className="font-body text-base font-700 text-forest-deep">{card.value}</p>
              <p className="font-body text-sm text-ink-soft/60 mt-0.5">{card.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How to get there */}
      <section className="max-w-5xl mx-auto px-5 lg:px-8 mb-20" aria-labelledby="llegar-heading">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2
              id="llegar-heading"
              className="font-display font-light text-forest-deep text-3xl lg:text-4xl mb-5"
            >
              Cómo llegar
            </h2>
            <div className="space-y-5 font-body text-ink-soft leading-relaxed">
              <p>
                El Parque El Capitán se encuentra dentro de la colonia Fuentes del Valle, en San
                Pedro Garza García, Nuevo León. Está rodeado por calles residenciales y es
                accesible a pie o en bicicleta desde colonias vecinas como Residencial San Agustín,
                Cumbres Platinum y Del Río.
              </p>
              <p>
                <strong className="font-600 text-forest-deep">En bicicleta:</strong> Existen rutas
                ciclables que conectan con las ciclovías de Avenida Gómez Morín y la ciclovía del
                Arroyo Seco. Recomendamos usar aplicaciones de ciclismo urbano para planear la ruta
                más segura.
              </p>
              <p>
                <strong className="font-600 text-forest-deep">Transporte público:</strong> Consulta
                las rutas de autobús o Metrorrey más cercanas. El servicio de viaje compartido
                (Uber, DiDi, InDriver) llega sin problema hasta el acceso principal.
              </p>
              <div className="bg-terra/10 border-l-4 border-terra rounded-r-lg px-5 py-4">
                <p className="font-body text-sm text-ink-soft">
                  <strong className="font-600 text-terra">Nota sobre estacionamiento:</strong> El
                  estacionamiento disponible en la colonia es limitado y los espacios pertenecen a
                  los vecinos. Recomendamos llegar en bicicleta, caminando, o usando transporte
                  público / servicios de viaje compartido. Respeta siempre los espacios de los
                  vecinos.
                </p>
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="rounded-xl overflow-hidden border border-cream-dark h-72 lg:h-96 bg-sage/20 flex items-center justify-center">
            <div className="text-center px-8">
              <MapPin size={32} className="text-moss mx-auto mb-3" strokeWidth={1.5} />
              <p className="font-body text-sm text-ink-soft/60">
                Fuentes del Valle · San Pedro Garza García
              </p>
              <a
                href="https://maps.google.com/?q=Fuentes+del+Valle,+San+Pedro+Garza+García,+Nuevo+León"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 font-body text-sm font-600 text-forest hover:text-moss transition-colors"
              >
                Abrir en Google Maps →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Park rules */}
      <section className="bg-cream-dark py-16 lg:py-20 mb-0" aria-labelledby="reglas-heading">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <h2
            id="reglas-heading"
            className="font-display font-light text-forest-deep text-3xl lg:text-4xl mb-3"
          >
            Reglas del parque
          </h2>
          <p className="font-body text-ink-soft mb-10">
            Seis compromisos para que el Parque El Capitán siga siendo un espacio vivo para todos.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rules.map((rule, i) => (
              <div key={rule.title} className="bg-cream rounded-xl p-7">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-display text-xs text-terra/40 font-light tracking-widest">
                    0{i + 1}
                  </span>
                  <span className="text-2xl" aria-hidden="true">{rule.emoji}</span>
                </div>
                <h3 className="font-body text-sm font-700 text-forest-deep mb-2">{rule.title}</h3>
                <p className="font-body text-sm text-ink-soft/70 leading-relaxed">{rule.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-5 lg:px-8 py-20 lg:py-24" aria-labelledby="faq-heading">
        <h2
          id="faq-heading"
          className="font-display font-light text-forest-deep text-3xl lg:text-4xl mb-10"
        >
          Preguntas frecuentes
        </h2>
        <dl className="space-y-0 divide-y divide-forest/10">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-5">
              <summary className="flex justify-between items-center cursor-pointer list-none gap-4">
                <dt className="font-body text-base font-600 text-forest-deep">{faq.q}</dt>
                <ChevronDown
                  size={18}
                  className="text-moss flex-shrink-0 group-open:rotate-180 transition-transform"
                  strokeWidth={2}
                />
              </summary>
              <dd className="mt-3 font-body text-sm text-ink-soft leading-relaxed">{faq.a}</dd>
            </details>
          ))}
        </dl>
      </section>
    </div>
  )
}
