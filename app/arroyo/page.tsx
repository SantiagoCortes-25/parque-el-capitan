import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'El Arroyo El Capitán — Parque El Capitán',
  description:
    'Historia y recuperación del Arroyo El Capitán: monitoreo ciudadano, jornadas de limpieza y el programa de restauración del ecosistema.',
}

export default function ArroyoPage() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden bg-forest-deep">
        <img
          src="https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?auto=format&fit=crop&w=2000&q=80"
          alt="El Arroyo El Capitán con agua clara entre vegetación nativa"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/40 to-forest-deep/90" />
        <div className="absolute inset-0 flex items-end max-w-4xl mx-auto px-5 lg:px-8 pb-16">
          <div>
            <p className="font-body text-xs font-600 tracking-[0.2em] text-sage uppercase mb-4">
              — Ecosistema
            </p>
            <h1
              className="font-display font-light text-cream mb-3 leading-tight"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              El Arroyo{' '}
              <em className="italic text-sage">El Capitán</em>
            </h1>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-3xl mx-auto px-5 lg:px-8 py-20 lg:py-24">
        <div className="space-y-8 font-body text-ink-soft leading-relaxed text-base lg:text-lg">
          <p>
            El Arroyo El Capitán es una de las pocas corrientes de agua natural que todavía
            atraviesan el tejido urbano de San Pedro Garza García. Durante décadas, fue testigo
            del crecimiento de Fuentes del Valle: primero un símbolo de vida en el barrio, luego,
            con el paso del tiempo y la expansión urbana, un receptor involuntario de residuos
            arrastrados desde calles y canales aledaños.
          </p>
          <p>
            La contaminación, la pérdida de vegetación riparia y la reducción del caudal natural
            impactaron la biodiversidad del arroyo. Especies que habitaban sus orillas desaparecieron.
            El agua, que en décadas pasadas era limpia, comenzó a reflejar el costo del descuido
            colectivo.
          </p>

          {/* Pull quote */}
          <blockquote className="border-l-4 border-sage pl-6 py-2 my-10">
            <p className="font-display italic font-light text-forest-deep text-2xl lg:text-3xl leading-snug">
              "El arroyo no es un accidente geográfico. Es el corazón del parque."
            </p>
            <footer className="font-body text-sm text-ink-soft/50 mt-3">
              — Programa de Restauración, Junta de Vecinos Fuentes del Valle
            </footer>
          </blockquote>

          <h2 className="font-display font-light text-forest-deep text-2xl lg:text-3xl mt-10 mb-4">
            La recuperación
          </h2>
          <p>
            Desde 2018, la Junta de Vecinos Fuentes del Valle —en alianza con colonias vecinas y
            autoridades de Agua y Drenaje de Nuevo León— implementó un programa de monitoreo
            ciudadano del arroyo. Cada mes, voluntarios toman muestras del agua, documentan la
            fauna presente y limpian los tramos más afectados.
          </p>
          <p>
            Los resultados son visibles: la calidad del agua ha mejorado significativamente, han
            regresado especies de aves que no se veían en décadas, y los márgenes del arroyo están
            siendo revegetados con plantas nativas que estabilizan el suelo y ofrecen refugio a la
            fauna.
          </p>
          <p>
            Cada jornada de limpieza es también un evento de encuentro comunitario. Las personas
            que se conocen cuidando el arroyo construyen vínculos que van más allá del parque.
          </p>

          <h2 className="font-display font-light text-forest-deep text-2xl lg:text-3xl mt-10 mb-4">
            Cómo puedes contribuir
          </h2>
          <ul className="space-y-3">
            {[
              'Visita el parque sin tirar basura, especialmente cerca del arroyo.',
              'Únete a las jornadas mensuales de limpieza (no se necesita experiencia).',
              'Difunde la información sobre el programa de recuperación.',
              'Reporta derrames o contaminación al correo de la Junta de Vecinos.',
              'Si vives en las colonias aledañas, evita que residuos de calle lleguen al cauce.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="text-sage font-bold mt-0.5 flex-shrink-0">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA block */}
        <div className="mt-14 p-8 bg-forest-deep rounded-xl text-center">
          <p className="font-display italic font-light text-cream text-xl mb-5">
            La próxima jornada de limpieza es el 15 de mayo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/voluntariado" className="btn-primary btn-cream inline-flex">
              Ver calendario de voluntariado
            </Link>
            <Link href="/contacto" className="btn-primary btn-outline-cream inline-flex">
              Contáctanos
            </Link>
          </div>
        </div>

        {/* Related pages */}
        <div className="mt-16 pt-10 border-t border-forest/15">
          <p className="font-body text-xs text-ink-soft/40 uppercase tracking-widest mb-6">También te puede interesar</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/visita" className="group p-5 bg-cream-dark rounded-xl hover:bg-forest hover:text-cream transition-all">
              <p className="font-body text-xs text-ink-soft/50 group-hover:text-cream/60 uppercase tracking-wide mb-1">Información</p>
              <p className="font-body text-base font-600 text-forest-deep group-hover:text-cream">Planea tu visita →</p>
            </Link>
            <Link href="/actividades" className="group p-5 bg-cream-dark rounded-xl hover:bg-forest hover:text-cream transition-all">
              <p className="font-body text-xs text-ink-soft/50 group-hover:text-cream/60 uppercase tracking-wide mb-1">Qué hacer</p>
              <p className="font-body text-base font-600 text-forest-deep group-hover:text-cream">Actividades en el parque →</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
