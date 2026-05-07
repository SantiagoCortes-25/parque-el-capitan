'use client'

export default function ContactForm() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-5"
      aria-label="Formulario de contacto"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="nombre"
            className="font-body text-xs font-600 text-ink-soft/60 uppercase tracking-wide block mb-1.5"
          >
            Nombre
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            className="w-full px-4 py-3 rounded-lg border border-forest/15 bg-white font-body text-sm text-ink focus:outline-none focus:border-sage transition-colors placeholder:text-ink-soft/30"
            placeholder="Tu nombre"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="font-body text-xs font-600 text-ink-soft/60 uppercase tracking-wide block mb-1.5"
          >
            Correo electrónico
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full px-4 py-3 rounded-lg border border-forest/15 bg-white font-body text-sm text-ink focus:outline-none focus:border-sage transition-colors placeholder:text-ink-soft/30"
            placeholder="tu@correo.com"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="asunto"
          className="font-body text-xs font-600 text-ink-soft/60 uppercase tracking-wide block mb-1.5"
        >
          Asunto
        </label>
        <select
          id="asunto"
          name="asunto"
          className="w-full px-4 py-3 rounded-lg border border-forest/15 bg-white font-body text-sm text-ink focus:outline-none focus:border-sage transition-colors"
        >
          <option value="">Selecciona un tema</option>
          <option value="voluntariado">Quiero ser voluntario</option>
          <option value="evento">Organizar un evento</option>
          <option value="reporte">Reportar un problema</option>
          <option value="prensa">Medios y prensa</option>
          <option value="otro">Otro</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="mensaje"
          className="font-body text-xs font-600 text-ink-soft/60 uppercase tracking-wide block mb-1.5"
        >
          Mensaje
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={5}
          className="w-full px-4 py-3 rounded-lg border border-forest/15 bg-white font-body text-sm text-ink focus:outline-none focus:border-sage transition-colors placeholder:text-ink-soft/30 resize-none"
          placeholder="¿En qué podemos ayudarte?"
        />
      </div>

      <button
        type="submit"
        className="w-full btn-primary btn-forest justify-center text-sm py-3.5"
      >
        Enviar mensaje
      </button>
    </form>
  )
}
