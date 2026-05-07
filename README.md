# Parque El Capitán — Sitio Web Oficial

Sitio web institucional del Parque El Capitán en Fuentes del Valle, San Pedro Garza García, Nuevo León, México. Gestionado por la [Junta de Vecinos Fuentes del Valle A.C.](https://juntavecinosfuentes.com)

## Stack

- **Framework:** Next.js 14 (App Router)
- **Estilos:** Tailwind CSS + CSS custom properties
- **Tipografía:** Fraunces (display) + Manrope (body) via Google Fonts
- **Íconos:** Lucide React
- **Imágenes:** Unsplash (temporales — ver sección de reemplazo)
- **Despliegue:** Vercel

---

## Correr localmente

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo (http://localhost:3000)
npm run dev

# Build de producción
npm run build
npm start
```

Requiere Node.js 18.17 o superior.

---

## Despliegue en Vercel

### Opción A — Un clic (recomendado)

1. Sube este repositorio a GitHub/GitLab/Bitbucket
2. Ve a [vercel.com/new](https://vercel.com/new) y selecciona el repositorio
3. Vercel detecta automáticamente Next.js — haz clic en **Deploy**

### Opción B — CLI

```bash
npm i -g vercel
vercel
```

El archivo `vercel.json` ya está configurado para Next.js.

---

## Estructura del proyecto

```
parque-el-capitan/
├── app/
│   ├── layout.tsx          # Layout global (nav, footer, metadata)
│   ├── page.tsx            # Homepage
│   ├── globals.css         # CSS custom properties, animaciones, base styles
│   ├── visita/page.tsx     # Página de información de visita
│   ├── actividades/page.tsx
│   ├── arroyo/page.tsx
│   ├── voluntariado/page.tsx
│   └── contacto/page.tsx
├── components/
│   ├── Navbar.tsx          # Navegación sticky con efecto scroll
│   ├── Hero.tsx            # Hero full-viewport con Ken Burns
│   ├── QuickInfo.tsx       # Barra de accesos rápidos
│   ├── SobreElParque.tsx   # Sección "sobre el parque" con stats
│   ├── ArroyoSection.tsx   # Split section del arroyo
│   ├── VisitaResponsable.tsx # 6 compromisos del visitante
│   ├── ActividadesGrid.tsx # Grid de actividades con hover
│   ├── VoluntariadoSection.tsx # Sección Amigos del Capitán + eventos
│   ├── Testimonios.tsx     # 3 testimoniales
│   ├── SobreJunta.tsx      # Sobre la Junta de Vecinos
│   └── Footer.tsx          # Footer con newsletter y contacto
├── public/images/          # Imágenes locales (actualmente vacío)
├── next.config.js
├── tailwind.config.ts
└── vercel.json
```

---

## Cómo actualizar el contenido

### Cambiar textos del homepage

Cada sección es un componente independiente en `/components`. Los textos están directamente en los archivos `.tsx` — no hay CMS. Para editar:

- **Sobre el parque:** `components/SobreElParque.tsx` — stats y párrafos
- **Arroyo:** `components/ArroyoSection.tsx`
- **Compromisos:** `components/VisitaResponsable.tsx` — array `commitments`
- **Actividades:** `components/ActividadesGrid.tsx` — array `activities`
- **Eventos de voluntariado:** `components/VoluntariadoSection.tsx` — array `events`
- **Testimoniales:** `components/Testimonios.tsx` — array `testimonios`

### Agregar / cambiar eventos del calendario

En `components/VoluntariadoSection.tsx` y `app/voluntariado/page.tsx`, modifica el array `events`:

```ts
const events = [
  {
    day: '15',
    month: 'Mayo',
    title: 'Limpieza del Arroyo El Capitán',
    location: 'Acceso poniente · 7:00 AM',
  },
  // ... agregar más eventos aquí
]
```

### Cambiar colores

Los colores están definidos como CSS custom properties en `app/globals.css` y extendidos en `tailwind.config.ts`. Para cambiar la paleta, edita ambos archivos:

```css
/* app/globals.css */
:root {
  --cream: #F2EDE0;
  --forest: #1E3328;
  /* etc. */
}
```

---

## Reemplazar fotos de Unsplash con fotos reales del parque

Las imágenes actuales son fotos de Unsplash usadas como placeholder. Para usar fotos reales del Parque El Capitán:

### Opción A — Imágenes locales (recomendada para producción)

1. Coloca tus imágenes en `/public/images/` (ej: `hero.jpg`, `arroyo.jpg`, `trail.jpg`)
2. Reemplaza las URLs de Unsplash en los componentes por rutas locales:
   ```tsx
   // Antes (Unsplash):
   src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?..."
   
   // Después (local):
   src="/images/hero.jpg"
   ```
3. Si usas `next/image`, importa el componente y reemplaza los `<img>` tags

### Opción B — CDN externo (Cloudinary, etc.)

1. Sube tus imágenes a Cloudinary o similar
2. Agrega el dominio en `next.config.js`:
   ```js
   images: {
     remotePatterns: [
       { protocol: 'https', hostname: 'res.cloudinary.com' },
     ],
   }
   ```
3. Reemplaza las URLs en los componentes

### Imágenes por sección

| Sección | Archivo | Descripción ideal |
|---------|---------|-------------------|
| Hero | `components/Hero.tsx` | Vista panorámica del parque, árboles, luz natural |
| Arroyo | `components/ArroyoSection.tsx` | El arroyo con agua, vegetación verde |
| Caminar | `components/ActividadesGrid.tsx` | Sendero del parque |
| Correr | `components/ActividadesGrid.tsx` | Persona corriendo en el parque |
| Ciclismo | `components/ActividadesGrid.tsx` | Ciclista en el parque |
| Aves | `components/ActividadesGrid.tsx` | Ave nativa del parque |
| Picnic | `components/ActividadesGrid.tsx` | Área de picnic del parque |
| Voluntariado | `components/ActividadesGrid.tsx` | Jornada de limpieza del arroyo |

---

## Dominio personalizado en Vercel

1. En el dashboard de Vercel → Settings → Domains
2. Agrega tu dominio (ej: `parquecapitan.mx`)
3. Configura los DNS según las instrucciones de Vercel

Actualiza las URLs absolutas en `app/layout.tsx` (OG tags) con el dominio real.

---

## Contacto técnico

Este sitio fue construido por la Junta de Vecinos Fuentes del Valle A.C. Para soporte técnico o cambios estructurales, contactar a través de [juntavecinosfuentes.com](https://juntavecinosfuentes.com).
