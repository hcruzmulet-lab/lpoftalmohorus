# Páginas de campaña con el estilo nuevo

Fecha: 2026-12-04 · Rama: `feat/portada-lente` · Sigue a `2026-12-04-rediseno-sitio-design.md`

## Intención

El dueño quiere que el sitio se sienta como **una sola página**. Decisión acordada: la home es el sitio
público completo; /cirugias, /dra-yelin y /optica se mantienen solo como páginas de destino de anuncios
(enlaces de campañas, QR, bio de Instagram), fuera del menú, con el mismo diseño de la home para que no se
sientan como otro sitio. No se borran porque romperían enlaces de anuncios y la medición por campaña
(los leads llegan a Google Sheets con su `campaign` y sus UTM).

## Metas

- Las tres páginas usan el sistema visual de la home: Manrope, kicker en mayúsculas espaciadas, botones
  redondeados, fondos `#f3efe9` / lavanda / `ink`, fotos de la sesión profesional.
- Cabecera y pie de campaña alineados con la home (logo + WhatsApp; pie con dirección, horario y redes).
- Sin cifras ni testimonios inventados en ninguna página ("99%", "+10k", "4.9", "+500 reseñas", testimonios
  `published: false`).
- La home gana: preguntas frecuentes (las de cirugía, reutilizadas) antes de la agenda, y las redes de la
  doctora en el pie (hoy apuntan a `#`).

## No-metas

- Cambiar la lógica de leads (`LeadForm`, `src/lib/leads.ts`, `/api/leads`, `campaigns.ts` interests).
- Enlazar las campañas desde el menú de la home (la franja de óptica sigue enlazando a /optica).
- Contenido real final (pendiente del cuestionario).

## Estructura por página

- **/cirugias:** hero (título, texto, foto, formulario) → cirugías que realizamos (lista con "Quiero
  valoración") → camino a tu cirugía (4 pasos, fondo `ink`) → preguntas frecuentes → cierre con formulario.
  Se quitan las cifras y la sección de testimonios/calificación.
- **/dra-yelin:** hero con retrato nuevo (sin el recorte viejo ni el iris) y botones de redes →
  trayectoria (mismo bloque `DoctorStory` de la home, con su botón apuntando al formulario de la página)
  → redes → formulario.
- **/optica:** hero con formulario → qué incluye (3 tarjetas con chips de lunas) → 3 pasos → cierre con
  formulario.

## Enfoques

- **A. Componentes compartidos + páginas reescritas** (elegido): `CampaignHero`, `FaqList`, `ProcessSteps`
  reutilizables; `DoctorStory` acepta el destino del botón. Coherencia garantizada con poco código.
- B. Solo cambiar clases en las páginas actuales: rápido pero deja tres variantes que se desalinean.
- C. Fusionar las campañas como secciones de la home y redirigir: rompe la medición por campaña (descartado
  con el dueño).

## Fotos

`/dra/bata-sillon-cerca.jpg` (hero /dra-yelin), `/dra/bata-inclinada-sonrisa.jpg` (hero /cirugias),
`/dr1.jpeg` (cierre /cirugias), stock existente en /optica. Recortes que dejan fuera la marca de agua inferior.
