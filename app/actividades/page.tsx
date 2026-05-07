import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Actividades — Parque El Capitán',
  description:
    'Descubre las actividades disponibles en el Parque El Capitán: caminar, correr, ciclismo, observación de aves, picnic y voluntariado.',
}

const activities = [
  {
    name: 'Caminar',
    img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    alt: 'Sendero arbolado en el parque',
    desc: 'Los senderos del Parque El Capitán recorren el perímetro del área verde y cruzan el arroyo en puntos designados. El recorrido completo ronda los 2.5 km y ofrece zonas de sombra durante todo el año gracias al dosel arbóreo nativo.',
    tips: ['Horario recomendado: 6:00–9:00 AM o después de las 5:00 PM', 'Lleva agua suficiente', 'Cede el paso a corredores en zonas estrechas'],
  },
  {
    name: 'Correr',
    img: 'https://images.unsplash.com/photo-1486218119243-13883505764c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Corredor en sendero de parque',
    desc: 'El parque tiene circuitos sugeridos para corredores de distintos niveles. La zona perimetral ofrece una superficie estable, mientras que los senderos interiores presentan mayor variación de terreno.',
    tips: ['Anuncia tu paso al acercarte a peatones', 'Respeta la dirección sugerida del circuito', 'Cuidado con raíces en senderos interiores'],
  },
  {
    name: 'Ciclismo',
    img: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80',
    alt: 'Ciclista en área verde',
    desc: 'La ciclovía perimetral del parque cuenta con buffer vegetal en los tramos más usados y cruces señalizados con peatones. Está diseñada para ciclismo recreativo a velocidad moderada.',
    tips: ['Velocidad máxima recomendada: 15 km/h dentro del parque', 'Respeta los cruces peatonales', 'Usa tu timbre al aproximarte a grupos'],
  },
  {
    name: 'Observación de aves',
    img: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1200&q=80',
    alt: 'Pájaro posado en rama',
    desc: 'Con 47 especies registradas, el Parque El Capitán es uno de los puntos de mayor diversidad avifaunística en San Pedro Garza García. El área del arroyo y los árboles maduros son los mejores puntos de observación.',
    tips: ['Mejor horario: amanecer (6:00–8:00 AM)', 'Trae binoculares y guía de campo', 'Mantén silencio y distancia de al menos 5 metros'],
  },
  {
    name: 'Picnic en familia',
    img: 'https://images.unsplash.com/photo-1528498033373-3c6c08e93d79?auto=format&fit=crop&w=1200&q=80',
    alt: 'Familia en picnic al aire libre',
    desc: 'Las áreas de picnic del parque están designadas en zonas específicas para no interferir con los ecosistemas sensibles ni con las rutas de corredores y ciclistas. Son ideales para reuniones familiares tranquilas.',
    tips: ['Usa únicamente las áreas designadas para picnic', 'Llévate todos tus residuos', 'No hagas fogatas ni parrilladas'],
  },
  {
    name: 'Voluntariado',
    img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Voluntarios trabajando en área verde',
    desc: 'Las jornadas de voluntariado son el corazón del programa Amigos del Capitán. Cada mes se organizan actividades de limpieza del arroyo, reforestación, monitoreo de fauna y talleres comunitarios.',
    tips: ['Consulta el calendario de jornadas', 'No se necesita experiencia previa', 'Se proporcionan herramientas y equipo'],
  },
]

export default function ActividadesPage() {
  return (
    <div className="bg-cream">
      {/* Page Hero */}
      <section className="bg-forest-deep py-24 lg:py-28 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1600&q=60)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-forest-deep/80" />
        <div className="relative max-w-4xl mx-auto px-5 lg:px-8 text-center">
          <p className="font-body text-xs font-600 tracking-[0.2em] text-sage/80 uppercase mb-5">
            — Qué hacer
          </p>
          <h1
            className="font-display font-light text-cream mb-5 leading-tight"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
          >
            Actividades
          </h1>
          <p className="font-body text-cream/70 text-lg max-w-xl mx-auto leading-relaxed">
            El Capitán es un parque para todos. Aquí hay espacio para el descanso, el movimiento, la
            contemplación y el trabajo colectivo.
          </p>
        </div>
      </section>

      {/* Activities detail */}
      <section className="max-w-5xl mx-auto px-5 lg:px-8 py-20 space-y-20">
        {activities.map((activity, i) => (
          <article
            key={activity.name}
            className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
              i % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
              <div className="rounded-xl overflow-hidden h-72 lg:h-80 bg-moss">
                <img
                  src={activity.img}
                  alt={activity.alt}
                  className="w-full h-full object-cover"
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
              </div>
            </div>
            <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
              <h2 className="font-display font-light text-forest-deep text-3xl lg:text-4xl mb-4">
                {activity.name}
              </h2>
              <p className="font-body text-ink-soft leading-relaxed mb-6">{activity.desc}</p>
              <div className="bg-cream-dark rounded-lg p-5">
                <h3 className="font-body text-xs font-600 uppercase tracking-widest text-ink-soft/50 mb-3">
                  Consejos
                </h3>
                <ul className="space-y-2">
                  {activity.tips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2 font-body text-sm text-ink-soft">
                      <span className="text-sage mt-1 flex-shrink-0">•</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
