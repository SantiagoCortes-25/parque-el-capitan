# Guía de uso — Parque El Capitán

Esta guía está escrita para personas **sin experiencia en programación**. Aquí aprenderás a correr la página en tu computadora, entender cómo está organizada, y hacer cambios de contenido sin tocar código complejo.

---

## ¿Qué es este proyecto?

Es el sitio web oficial del **Parque El Capitán** en Fuentes del Valle, San Pedro Garza García. Está construido con tecnologías modernas de desarrollo web, pero todo el contenido (textos, imágenes, eventos) está organizado de forma que puedas editarlo fácilmente.

---

## 1. Requisitos previos

Antes de correr la página necesitas tener instalado en tu computadora:

### Node.js
Node.js es el motor que hace funcionar la página localmente. Para instalarlo:

1. Ve a [nodejs.org](https://nodejs.org)
2. Descarga la versión **LTS** (la que dice "Recommended for most users")
3. Instálalo como cualquier programa (siguiente → siguiente → instalar)
4. Para verificar que quedó instalado, abre la terminal y escribe:
   ```
   node --version
   ```
   Debe aparecer algo como `v20.x.x`

### Terminal (línea de comandos)
- **Windows:** Busca "PowerShell" en el menú inicio
- **Mac:** Busca "Terminal" en aplicaciones

---

## 2. Correr la página localmente

"Correr localmente" significa ver la página en tu navegador sin necesidad de internet.

### Pasos:

**1. Abre la terminal** y navega a la carpeta del proyecto:
```
cd ruta/a/parque-el-capitan
```
> Tip: En Windows puedes arrastrar la carpeta al PowerShell para obtener la ruta automáticamente.

**2. Instala las dependencias** (solo necesitas hacer esto la primera vez):
```
npm install
```
Esto descarga todos los paquetes necesarios. Puede tardar 1-2 minutos.

**3. Inicia el servidor de desarrollo:**
```
npm run dev
```

**4. Abre tu navegador** y ve a:
```
http://localhost:3000
```

¡Listo! Verás el sitio funcionando. Para detenerlo, presiona `Ctrl + C` en la terminal.

---

## 3. Estructura del proyecto — qué está dónde

```
parque-el-capitan/
│
├── app/                    ← Las páginas del sitio
│   ├── page.tsx            ← Página de inicio (lo que ves en /)
│   ├── arroyo/page.tsx     ← Página del arroyo (/arroyo)
│   ├── visita/page.tsx     ← Cómo visitar el parque (/visita)
│   ├── actividades/page.tsx ← Qué hacer en el parque (/actividades)
│   ├── voluntariado/page.tsx ← Programa Amigos del Capitán (/voluntariado)
│   └── contacto/page.tsx   ← Formulario de contacto (/contacto)
│
├── components/             ← Bloques visuales reutilizables
│   ├── Navbar.tsx          ← La barra de navegación (menú)
│   ├── Footer.tsx          ← El pie de página
│   ├── Hero.tsx            ← La imagen grande de inicio
│   ├── SobreElParque.tsx   ← Sección "Sobre el parque" con estadísticas
│   ├── ArroyoSection.tsx   ← Sección del arroyo en el inicio
│   ├── ActividadesGrid.tsx ← Tarjetas de actividades
│   ├── VoluntariadoSection.tsx ← Sección de voluntariado con eventos
│   ├── Galeria.tsx         ← Galería de fotos
│   ├── Novedades.tsx       ← Noticias del parque
│   ├── Testimonios.tsx     ← Testimoniales de visitantes
│   └── ContactForm.tsx     ← Formulario de contacto
│
└── app/globals.css         ← Colores, tipografías y estilos globales
```

**Regla simple:** Si quieres editar algo que ves en la página, busca el componente que corresponde en la lista de arriba y edita ese archivo.

---

## 4. Cómo cambiar el contenido

### Cambiar textos

Los textos están directamente en los archivos `.tsx`. Busca el texto que quieres cambiar, edítalo, guarda el archivo, y la página se actualiza automáticamente en el navegador.

**Ejemplo:** Para cambiar el horario del parque, busca en `app/contacto/page.tsx` o `components/Footer.tsx` la línea que dice:
```
Todos los días · 5:00 AM – 10:00 PM
```
Y cámbiala por el horario correcto.

---

### Cambiar las estadísticas del parque

En `components/SobreElParque.tsx`, busca esta sección al inicio del archivo:

```javascript
const stats = [
  { raw: '12',   target: 12,  suffix: '',  label: 'Hectáreas de área natural protegida' },
  { raw: '47',   target: 47,  suffix: '',  label: 'Especies de aves registradas' },
  { raw: '9',    target: 9,   suffix: '',  label: 'Colonias aliadas en su recuperación' },
  { raw: '500+', target: 500, suffix: '+', label: 'Voluntarios activos al año' },
]
```

Cambia los números y las descripciones según los datos reales del parque. El campo `target` es el número que se animará, y `label` es el texto descriptivo debajo.

---

### Agregar o quitar eventos del calendario

En `components/VoluntariadoSection.tsx` y en `app/voluntariado/page.tsx`, encontrarás una lista de eventos como esta:

```javascript
const events = [
  {
    day: '15',
    month: 'Mayo',
    title: 'Limpieza del Arroyo El Capitán',
    location: 'Acceso poniente · 7:00 AM',
  },
  // ... más eventos
]
```

- **Para agregar un evento:** copia un bloque `{ day: ..., month: ..., title: ..., location: ... }` y agrégalo a la lista, separado por coma.
- **Para quitar un evento:** borra el bloque completo (desde `{` hasta `}`).
- **Para modificar un evento:** cambia el texto dentro de las comillas.

> Importante: edita **ambos archivos** para que el calendario en la página de inicio y en la página de voluntariado coincidan.

---

### Cambiar las noticias

En `components/Novedades.tsx`, busca el array `noticias`:

```javascript
const noticias = [
  {
    tag: 'Conservación',        // Etiqueta de categoría
    tagColor: 'bg-sage/20 text-moss',  // Color (no cambiar)
    date: '28 Abr 2026',        // Fecha de la noticia
    title: 'El título de la noticia aquí',
    excerpt: 'El texto breve que aparece bajo el título.',
    img: 'URL de la imagen',    // Ver sección de imágenes abajo
  },
  // ... más noticias
]
```

Hay 3 noticias. Cambia el texto de cada una según lo que haya pasado realmente en el parque.

---

### Cambiar las fotos

Las imágenes actuales vienen de Unsplash (banco de imágenes gratuito). Para cambiarlas por fotos reales del parque:

**Opción A — Subir fotos propias:**
1. Coloca las fotos en la carpeta `public/images/` (créala si no existe)
   - Nombra las fotos con minúsculas y sin espacios: `hero.jpg`, `arroyo.jpg`, etc.
2. En el archivo del componente, busca la URL de Unsplash que empieza con `https://images.unsplash.com/...` y reemplázala por `/images/nombre-de-tu-foto.jpg`

**Opción B — Usar fotos desde internet:**
Cualquier URL pública de imagen funciona. Solo reemplaza la URL de Unsplash por la URL de tu foto.

#### ¿Qué foto corresponde a qué sección?

| Sección | Archivo | Descripción ideal de la foto |
|---------|---------|------------------------------|
| Hero (imagen grande del inicio) | `components/Hero.tsx` | Vista panorámica del parque |
| El Arroyo | `components/ArroyoSection.tsx` | El arroyo con agua y vegetación |
| Galería (6 fotos) | `components/Galeria.tsx` | Distintos rincones del parque |
| Actividades | `components/ActividadesGrid.tsx` | Personas haciendo cada actividad |
| Noticias | `components/Novedades.tsx` | Fotos de eventos o naturaleza |
| Página del arroyo | `app/arroyo/page.tsx` | El arroyo desde arriba |
| Página voluntariado | `app/voluntariado/page.tsx` | Jornada de limpieza |

---

### Cambiar el correo de contacto

El correo `contacto@juntavecinosfuentes.com` aparece en varios archivos. Para cambiarlo de forma global, busca ese texto en todos los archivos y reemplázalo. Los archivos donde aparece son:

- `app/contacto/page.tsx`
- `app/voluntariado/page.tsx`
- `components/Footer.tsx`
- `components/VoluntariadoSection.tsx`

---

### Cambiar los colores del sitio

Los colores están definidos en `app/globals.css` al inicio del archivo:

```css
:root {
  --cream: #F2EDE0;        /* Beige claro — fondo principal */
  --forest: #1E3328;       /* Verde oscuro — color primario */
  --forest-deep: #142119;  /* Verde muy oscuro — encabezados */
  --moss: #4A6B4A;         /* Verde medio — acentos */
  --sage: #8DA17B;         /* Verde claro — detalles */
  --terra: #B85F3D;        /* Terracota — alertas y etiquetas */
  --ink: #1B1610;          /* Casi negro — texto principal */
  --ink-soft: #3D352A;     /* Café oscuro — texto secundario */
}
```

Cambia el código hexadecimal (`#F2EDE0`, etc.) por el color que desees. Puedes usar [coolors.co](https://coolors.co) para explorar paletas.

---

## 5. Cómo publicar los cambios en internet

Asumiendo que el proyecto ya está conectado a GitHub y a Vercel (ver README.md), publicar cambios es así:

```
git add .
git commit -m "Descripción de lo que cambié"
git push
```

Vercel detecta automáticamente el push y despliega la nueva versión en 1-2 minutos. No necesitas hacer nada más.

---

## 6. Preguntas frecuentes

**¿Rompí algo y no sé cómo arreglarlo?**
Si tienes git configurado, puedes volver al estado anterior con:
```
git restore .
```
Esto deshace todos los cambios que no hayas guardado en git.

**¿Por qué no se actualiza la página cuando guardo?**
El servidor de desarrollo (`npm run dev`) debería actualizarse automáticamente. Si no lo hace, detén el servidor con `Ctrl + C` y vuelve a correrlo con `npm run dev`.

**¿Puedo editar los archivos con cualquier programa?**
Sí. Puedes usar:
- **Visual Studio Code** (recomendado, gratis): [code.visualstudio.com](https://code.visualstudio.com)
- **Notepad++** (Windows)
- El bloc de notas (no recomendado — no colorea el código)

**¿Qué pasa si hay un error en rojo en la terminal?**
Lee el mensaje de error. Generalmente indica el archivo y la línea donde está el problema. Los errores más comunes son comillas sin cerrar o llaves `{}` desbalanceadas.

**¿Cómo agrego una nueva página al sitio?**
Crea una carpeta nueva dentro de `app/` con el nombre de la página y agrega un archivo `page.tsx` dentro. Por ejemplo, para crear `/donaciones`:
1. Crea la carpeta `app/donaciones/`
2. Crea el archivo `app/donaciones/page.tsx`
3. Agrega el link en `components/Navbar.tsx` y `components/Footer.tsx`

---

## 7. Glosario rápido

| Término | Qué significa |
|---------|---------------|
| `npm install` | Descarga todos los paquetes necesarios para que el proyecto funcione |
| `npm run dev` | Inicia la página en modo desarrollo (solo en tu computadora) |
| `localhost:3000` | La dirección local donde se ve la página mientras desarrollas |
| `.tsx` | Archivo de código que mezcla TypeScript y HTML-like (JSX) |
| `component` | Un bloque visual reutilizable (como el Navbar o el Footer) |
| `git push` | Sube los cambios a GitHub y dispara el despliegue automático en Vercel |
| `Vercel` | El servicio que publica la página en internet automáticamente |

---

*Esta guía fue preparada por el equipo de desarrollo. Para dudas técnicas mayores, contáctanos en el repositorio de GitHub del proyecto.*
