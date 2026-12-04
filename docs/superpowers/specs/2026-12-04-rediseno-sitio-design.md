# Rediseño del sitio OFTALMO HORUS Center

Fecha: 2026-12-04 · Rama: `feat/portada-lente`

## Intención

El cliente contrató. El sitio publicado fue una propuesta con datos inventados y un diseño de plantilla
(tarjetas iguales, repeticiones, poca animación). El objetivo es un sitio que se sienta **profesional,
cinematográfico y de confianza**, centrado en la Dra. Yelín Vento Rojas, que convierta visitas en citas por
WhatsApp. La portada "A través del lente" ya está construida y aprobada en esta rama.

## Metas

- Estructura clara, sin repeticiones, en 7 bloques.
- Cada sección con un momento visual propio, animado con transform/opacity (fluido en móvil).
- Usar la sesión de fotos profesional de la doctora.
- Mostrar solo información real; lo que falte queda como contenido provisional marcado o se oculta.

## No-metas

- Contenido real final (llega por el cuestionario en Drive; se reemplaza después).
- Rediseño de las páginas de campaña (/cirugias, /dra-yelin, /optica) en esta etapa.
- Publicar en Vercel: se decide después de revisar la rama.

## Anti-metas

- Testimonios, cifras o afirmaciones inventadas visibles ("99% éxito", "única clínica en Ecuador").
- Animaciones que traben el scroll en celulares de gama media.
- Volver al patrón de tarjetas idénticas con ícono morado.

## Estructura

1. **Portada "A través del lente"** (hecha). Termina presentando a la doctora con la foto `bata-mano-menton`.
2. **Servicios editorial.** Lista grande por especialidad: Cirugía de cataratas · Cirugía refractiva láser ·
   Glaucoma · Oftalmología pediátrica · Otras cirugías (pterigión, crosslinking, anillos, blefaroplastia,
   tumores, heridas) · Valoración general. Al pasar el mouse (escritorio) o tocar (móvil) se expande con
   imagen, descripción corta y "Agendar este servicio" (preselecciona el servicio en el formulario).
3. **Tecnología, galería horizontal.** Fondo oscuro (`ink`). Sección fija mientras se hace scroll; las tarjetas
   de equipos se desplazan de lado. En móvil: carrusel deslizable sin fijar.
4. **Óptica** (nuevo en la home, **franja compacta**: es un complemento del negocio, decidido por el dueño).
   Una banda baja con titular corto, examen visual · monturas · lunas como tres puntos en línea y botón a
   /optica. Se puede ampliar más adelante.
5. **La doctora: trayectoria.** Foto `bata-sillon-seria` grande, historia corta, formación, sociedades,
   registro profesional y una frase suya. Reemplaza la sección "Especialista" actual.
6. **Pacientes.** Calificación de Google y reseñas reales en carrusel. Se oculta (flag) hasta tener reseñas reales.
7. **Agenda + contacto + mapa**, un solo bloque. Formulario a WhatsApp (lógica actual de `Appointment` y
   `/api/leads` intacta), horario, dirección, mapa y emergencias 24/7 una sola vez. Foto `bata-sentada-sonrisa`.
   Luego el pie de página.

Se eliminan: las 4 tarjetas promo (`Highlights`), el segundo bloque "Agenda tu cita" (`CTA`) y las repeticiones
de 24/7, "15+ años" y botones "Agendar".

**Menú:** Servicios · Tecnología · Óptica · La doctora · Contacto + botón "Agendar". Barra superior eliminada
(teléfono y 24/7 pasan al menú móvil y al bloque de contacto).

## Sistema visual

- Tipografía: Manrope para títulos (reemplaza Sora), Figtree para texto.
- Colores: morado `#7c3aed` y dorado `#d4a853` de marca; neutros cálidos de la foto (`#c1b9af`, `#f3efe9`) y
  lavanda de la portada; `ink` para la sección oscura.
- Espaciado vertical compacto (secciones `py-16 md:py-20`).
- Movimiento: apariciones al hacer scroll con el componente `Reveal` existente; Lenis ya activo; todo respeta
  "reducir movimiento".

## Enfoques considerados

- **A. Rehacer las secciones existentes in situ** (elegido): mismo proyecto Next.js, componentes nuevos en
  `src/components/landing/`, se reutilizan `site.ts`, `campaigns.ts`, leads y `Reveal`. Menos riesgo, conserva
  el formulario que ya guarda leads.
- B. Librería de animación (GSAP/Framer Motion): más poder, más peso y dependencia; innecesaria para lo planeado.
- C. Página nueva separada: duplica lógica y rutas.

## Fotos

Guardadas en `public/dra/`. Uso: `bata-mano-menton` (portada), `bata-sillon-seria` (trayectoria),
`bata-sentada-sonrisa` (agenda). Las de vestido negro y blazer quedan disponibles para redes o la página
/dra-yelin. La marca de agua `@candy_photostudio` queda fuera de encuadre; confirmar permiso y si piden crédito.

## Pendiente del cliente

Datos de contacto reales, servicios confirmados, equipos reales, cifras, reseñas, logo. Mientras tanto se usan
los textos actuales marcados como provisionales en `site.ts`.
