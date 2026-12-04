# Rediseño del sitio OFTALMO HORUS — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reemplazar las secciones de la home bajo la portada "A través del lente" por 6 bloques nuevos (servicios editorial, galería de tecnología, franja de óptica, trayectoria de la doctora, pacientes, agenda+contacto) sin repeticiones y con tipografía Manrope.

**Architecture:** Next.js 16 App Router existente. El contenido (servicios, equipos, credenciales, testimonios) sale de los componentes a un módulo de datos `src/lib/content.ts` con tests; cada sección es un componente nuevo en `src/components/landing/`. El formulario (`Appointment`, `/api/leads`, `src/lib/leads.ts`) conserva su lógica; solo cambia su presentación.

**Tech Stack:** Next.js 16, React 19, Tailwind CSS 4, lucide-react, Lenis (ya instalado), Vitest (entorno `node`, solo `src/**/*.test.ts`).

**Spec:** `docs/superpowers/specs/2026-12-04-rediseno-sitio-design.md`

## Global Constraints

- Idioma español (Ecuador), tuteo en textos para pacientes.
- Colores: morado `#7c3aed` (`horus`), dorado `#d4a853` (`gold`), `ink` `#1d1433`; neutros de la foto `#c1b9af` y `#f3efe9`.
- Títulos en Manrope (`--font-display` apunta a Manrope; Sora se elimina). Texto en Figtree.
- Secciones con `py-16 md:py-20`.
- Animar solo `transform` y `opacity`. Todo respeta `prefers-reduced-motion: reduce`.
- No mostrar testimonios, cifras ni afirmaciones inventadas en la home ("99%", "+10k", "única clínica en Ecuador", "4.9 · +500").
- No cambiar la lógica de `src/lib/leads.ts`, `src/lib/submit-lead.ts` ni `src/app/api/leads/route.ts`.
- Las páginas de campaña (`/cirugias`, `/dra-yelin`, `/optica`) no se rediseñan; solo cambian sus imports.
- Fotos de la doctora en `public/dra/` (ya guardadas): `bata-sillon-seria.jpg` (trayectoria), `bata-sentada-sonrisa.jpg` (agenda); 854×1280.
- Commits: solo si el usuario los autorizó para esta ejecución; si no, dejar los cambios sin commit y reportarlo.
- Turbopack de este proyecto a veces no recarga `globals.css`: tras editar CSS, si el navegador no refleja el cambio, reiniciar `npm run dev -- -p 3100` borrando `.next/dev`.

## Review Focus

1. **"Agendar este servicio" en la lista editorial** debe preseleccionar el servicio correcto en el formulario, incluida la nueva fila "Otras cirugías" → test en Task 1 (`every catalog entry maps to a form service`).
2. **Galería horizontal en celular / tablet (<1024px)** no debe fijarse ni atrapar el scroll vertical: usa carrusel nativo con `overflow-x` y snap → verificación en Task 4 paso 4.
3. **Usuario con "reducir movimiento"**: la galería no se fija y se muestra como lista; la lista de servicios abre sin animación → verificación en Task 4 paso 4 y Task 3 paso 4.
4. **Navegación por anclas con Lenis** (`#servicios`, `#tecnologia`, `#optica`, `#doctora`, `#citas`) debe llegar a cada sección con el header fijo sin taparla → verificación en Task 2 paso 4.
5. **Sin testimonios publicados**: la sección Pacientes no se renderiza y el menú no enlaza a ella → test en Task 1 (`publishedTestimonials returns only published`) y verificación en Task 6.

---

### Task 1: Módulo de contenido `src/lib/content.ts`

**Files:**
- Create: `src/lib/content.ts`
- Create: `src/lib/content.test.ts`
- Modify: `src/components/landing/site.ts` (agregar servicio `otras-cirugias`)
- Modify: `src/app/(campanas)/cirugias/page.tsx:6` (import `testimonials` desde `@/lib/content`)
- Modify: `src/app/(campanas)/dra-yelin/page.tsx:6` (import `credentials` desde `@/lib/content`)

**Interfaces:**
- Consumes: `services`, `ServiceId` de `@/components/landing/site`.
- Produces:
  - `type ServiceEntry = { id: string; title: string; summary: string; details?: string[]; image: string; imageAlt: string; formService: ServiceId }`
  - `const serviceCatalog: ServiceEntry[]` (orden fijo, ver Step 3)
  - `type Equipment = { id: string; name: string; description: string; image?: string }` y `const equipment: Equipment[]` (4: OCT, topógrafo corneal, microscopio quirúrgico, láser excímer; textos actuales de `Technology.tsx`)
  - `type Credential = { title: string; description: string; icon: "graduation" | "award" | "globe" | "heart" }` y `const credentials: Credential[]` (4, textos actuales de `Specialist.tsx`)
  - `type Testimonial = { name: string; role: string; content: string; initials: string; published: boolean }`, `const testimonials: Testimonial[]` (los 4 actuales con `published: false`) y `function publishedTestimonials(list?: Testimonial[]): Testimonial[]`
  - `const doctor = { name: "Dra. Yelín Vento Rojas", role: "Fundadora de OFTALMO HORUS Center", bio: string, quote: string }` (textos actuales de `Specialist.tsx`)

- [ ] **Step 1: Write the failing tests** in `src/lib/content.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { serviceCatalog, publishedTestimonials, equipment, credentials, testimonials } from "./content";
import { services } from "@/components/landing/site";

describe("serviceCatalog", () => {
  it("lists the six specialties in order", () => {
    expect(serviceCatalog.map((s) => s.id)).toEqual([
      "cataratas", "laser", "glaucoma", "pediatrica", "otras-cirugias", "valoracion",
    ]);
  });
  it("every catalog entry maps to a form service", () => {
    const ids = services.map((s) => s.id as string);
    for (const s of serviceCatalog) expect(ids).toContain(s.formService);
  });
  it("other surgeries lists the six procedures", () => {
    const other = serviceCatalog.find((s) => s.id === "otras-cirugias");
    expect(other?.details).toEqual([
      "Pterigión", "Crosslinking", "Anillos corneales", "Blefaroplastia",
      "Tumores de párpado y conjuntiva", "Heridas de córnea y párpados",
    ]);
  });
});

describe("publishedTestimonials", () => {
  it("returns only published", () => {
    const list = [
      { name: "A", role: "r", content: "c", initials: "A", published: true },
      { name: "B", role: "r", content: "c", initials: "B", published: false },
    ];
    expect(publishedTestimonials(list).map((t) => t.name)).toEqual(["A"]);
  });
  it("hides every current placeholder testimonial", () => {
    expect(testimonials).toHaveLength(4);
    expect(publishedTestimonials()).toEqual([]);
  });
});

it("keeps four equipment entries and four credentials", () => {
  expect(equipment).toHaveLength(4);
  expect(credentials).toHaveLength(4);
});
```

- [ ] **Step 2: Run to verify failure**

Run: `npx vitest run src/lib/content.test.ts`
Expected: FAIL, `Cannot find module './content'`.

- [ ] **Step 3: Implement**

  - In `site.ts`, add `{ id: "otras-cirugias", name: "Otras cirugías" }` to `services` after `"pediatrica"` (stays `as const`; `ServiceId` widens automatically).
  - Create `content.ts` with the interfaces above. `serviceCatalog` entries (titles / `formService`): Cirugía de cataratas / `cataratas`; Cirugía refractiva láser / `laser`; Glaucoma / `glaucoma`; Oftalmología pediátrica / `pediatrica`; Otras cirugías / `otras-cirugias` (with the `details` array from the test); Valoración visual completa / `valoracion`. `summary`: reuse current copy from `Services.tsx` and `campaigns.ts` descriptions. Images: `/stock/cirugias-ojo.webp`, `/stock/optica-examen.webp`, `/dra3.jpeg`, `/modelo-ojo.jpg`, `/stock/cirugias-pareja.webp`, `/dra/bata-mesa-sonrisa.jpg` in that order, with Spanish `imageAlt`.
  - `publishedTestimonials(list = testimonials)` filters `published`.
  - Point the two campaign pages' imports to `@/lib/content` (`dra-yelin` maps `icon` string to the lucide icon locally: graduation→GraduationCap, award→Award, globe→Globe, heart→Heart).

- [ ] **Step 4: Run tests**

Run: `npx vitest run && npx tsc --noEmit -p .`
Expected: all tests PASS (46 previous + 6 new), no type errors.

- [ ] **Step 5: Commit** (si autorizado)

```bash
git add src/lib/content.ts src/lib/content.test.ts src/components/landing/site.ts "src/app/(campanas)"
git commit -m "Move landing content into a tested content module"
```

---

### Task 2: Tipografía, menú y anclas

**Files:**
- Modify: `src/app/layout.tsx` (quitar Sora)
- Modify: `src/app/globals.css` (`--font-display: var(--font-manrope)`; quitar `--font-hero` duplicado y usar `font-display` en la portada)
- Modify: `src/components/landing/Header.tsx` (sin barra superior; nuevos enlaces)
- Modify: `src/components/landing/LensHero.tsx` (`font-hero` → `font-display`; "Conocer a la doctora" → `#doctora`)

**Interfaces:**
- Produces: ids de sección que usan las tareas siguientes: `servicios`, `tecnologia`, `optica`, `doctora`, `citas`.

- [ ] **Step 1:** `layout.tsx`: eliminar `Sora` y su variable; `globals.css`: `--font-display: var(--font-manrope);`, borrar la línea `--font-hero`. Buscar `font-hero` en `src` y reemplazarlo por `font-display`.
- [ ] **Step 2:** `Header.tsx`: borrar el bloque "Barra superior de información". `navLinks` = Servicios `#servicios`, Tecnología `#tecnologia`, Óptica `#optica`, La doctora `#doctora`, Contacto `#citas`. Mantener botón "Agendar cita" y, en el menú móvil, la línea "Emergencias 24/7: {contact.phoneDisplay}".
- [ ] **Step 3:** Run `npx tsc --noEmit -p . && npx eslint src` → sin errores.
- [ ] **Step 4: Verificar en navegador** (`npm run dev -- -p 3100`, 1440×900 y 390×844): cada enlace del menú desplaza a su sección (las que aún no existen se verifican en la Task 8) y el título de la sección queda visible debajo del header de 72px; la portada se ve igual que antes (palabra y título en Manrope).
- [ ] **Step 5: Commit** (si autorizado): `git commit -am "Use Manrope for headings and simplify the header"`

---

### Task 3: Servicios editorial (`ServicesEditorial.tsx`)

**Files:**
- Create: `src/components/landing/ServicesEditorial.tsx`

**Interfaces:**
- Consumes: `serviceCatalog` (Task 1), `selectService(id: ServiceId)` de `site.ts`, `Reveal`.
- Produces: `export function ServicesEditorial(): JSX.Element` (section `id="servicios"`).

- [ ] **Step 1:** Componente cliente. Encabezado izquierdo ("Especialidades" + título "Cuidamos cada etapa de tu visión"). Lista de filas grandes numeradas `01…06` con el `title` en `text-[clamp(1.6rem,3.2vw,2.6rem)] font-display font-bold`. Estado `open: string` (inicial `serviceCatalog[0].id`). Escritorio (`lg`): dos columnas, lista a la izquierda; a la derecha un panel `sticky top-24` con la imagen del servicio abierto (`next/image`, `aspect-[4/5]`, `rounded-2xl`), `summary`, `details` como chips y botón "Agendar este servicio" (`href="#citas"`, `onClick={() => selectService(entry.formService)}`). Hover o focus de una fila cambia `open`. Móvil: acordeón; la fila abierta muestra imagen `aspect-[16/10]`, summary, chips y botón debajo de sí misma. Cada fila es un `<button aria-expanded>`.
- [ ] **Step 2:** Transición del panel: crossfade de `opacity` 300ms entre imágenes; en `prefers-reduced-motion` sin transición.
- [ ] **Step 3:** `npx tsc --noEmit -p . && npx eslint src` → sin errores.
- [ ] **Step 4: Verificar en navegador** (montado temporalmente en `page.tsx` o tras Task 8): hover cambia panel; clic en "Agendar este servicio" de "Otras cirugías" lleva a `#citas` con "Otras cirugías" seleccionado; en 390px el acordeón abre/cierra con teclado (Enter/Espacio).
- [ ] **Step 5: Commit** (si autorizado).

---

### Task 4: Galería de tecnología (`TechnologyGallery.tsx`)

**Files:**
- Create: `src/components/landing/TechnologyGallery.tsx`
- Modify: `src/app/globals.css` (bloque `/* Galería de tecnología */`)

**Interfaces:**
- Consumes: `equipment` (Task 1).
- Produces: `export function TechnologyGallery(): JSX.Element` (section `id="tecnologia"`, fondo `bg-ink`).

- [ ] **Step 1:** Escritorio (`min-width:1024px` y sin reducir movimiento): sección de altura `calc(100svh + N*60vw)` (N = número de equipos) con contenedor `sticky top-[72px] h-[calc(100svh-72px)]`; una pista horizontal de tarjetas (`w-[60vw]`, imagen o, si no hay `image`, un panel con el nombre gigante y el ícono) se traslada con `translateX(-progress * (trackWidth - viewportWidth))`. Progreso calculado como en `LensHero` (scroll pasivo + `requestAnimationFrame`, escribe `--tx` en el elemento). Encabezado fijo arriba a la izquierda: "Tecnología" + "Diagnóstico preciso, cirugías seguras" y un contador `01 / 04`.
- [ ] **Step 2:** Móvil, tablet y reducir movimiento: sin `sticky`; pista con `overflow-x-auto snap-x snap-mandatory`, tarjetas `w-[82vw] snap-center`. Decidir por `matchMedia("(min-width:1024px) and (prefers-reduced-motion: no-preference)")` en un `useEffect` y escuchar cambios.
- [ ] **Step 3:** `npx tsc --noEmit -p . && npx eslint src` → sin errores.
- [ ] **Step 4: Verificar en navegador:** 1440×900: al bajar, las 4 tarjetas pasan de derecha a izquierda y la sección suelta el scroll al terminar; medir cuadros con el script de `requestAnimationFrame` usado para la portada (p95 ≤ 1.2× del de la portada). 390×844: carrusel deslizable con el dedo, el scroll vertical nunca queda atrapado. Con DevTools emulando `prefers-reduced-motion: reduce` a 1440px: carrusel nativo, sin fijar.
- [ ] **Step 5: Commit** (si autorizado).

---

### Task 5: Franja de óptica (`OpticaStrip.tsx`)

**Files:**
- Create: `src/components/landing/OpticaStrip.tsx`

**Interfaces:**
- Produces: `export function OpticaStrip(): JSX.Element` (section `id="optica"`).

- [ ] **Step 1:** Banda compacta `bg-[#f3efe9] py-12 md:py-14`: a la izquierda "Óptica" (kicker) + "Mídete la vista y estrena lentes en el mismo lugar." (`font-display font-bold text-2xl md:text-3xl`); al centro tres puntos en línea con ícono lucide (`Eye` Examen visual, `Glasses` Monturas, `Sparkles` Lunas a tu medida); a la derecha botón contorno "Conoce la óptica" → `/optica` (`next/link`). En móvil se apila.
- [ ] **Step 2:** `npx tsc --noEmit -p . && npx eslint src` → sin errores; verificar en 1440 y 390 que la franja ocupa ≤ 260px de alto en escritorio.
- [ ] **Step 3: Commit** (si autorizado).

---

### Task 6: Trayectoria de la doctora y Pacientes

**Files:**
- Create: `src/components/landing/DoctorStory.tsx`
- Create: `src/components/landing/Patients.tsx`

**Interfaces:**
- Consumes: `doctor`, `credentials`, `publishedTestimonials` (Task 1), `Reveal`.
- Produces: `export function DoctorStory(): JSX.Element` (section `id="doctora"`), `export function Patients(): JSX.Element | null`.

- [ ] **Step 1: DoctorStory.** Fondo `#f3efe9`. Escritorio: foto `/dra/bata-sillon-seria.jpg` a la izquierda (`aspect-[4/5]`, recorte que excluye la marca de agua inferior: `object-cover object-[50%_30%]`), texto a la derecha: kicker "La doctora", `doctor.name` (`font-display font-extrabold text-[clamp(2.2rem,4vw,3.6rem)]`), `doctor.role`, `doctor.bio`, cita `doctor.quote` grande con línea dorada a la izquierda, y las 4 credenciales en grilla 2×2 sin cajas (ícono dorado + título + descripción). Botón "Agendar consulta con la doctora" → `#citas`. Animación: la foto entra con `Reveal`; las credenciales con `stagger={90}`.
- [ ] **Step 2: Patients.** `const list = publishedTestimonials(); if (list.length === 0) return null;` Si hay: título "Lo que dicen nuestros pacientes" y carrusel de tarjetas (reutilizar el marquee de `Testimonials.tsx`). Sin cifras de calificación hasta tener datos reales.
- [ ] **Step 3:** `npx tsc --noEmit -p . && npx eslint src && npx vitest run` → sin errores.
- [ ] **Step 4: Verificar en navegador:** la marca `@candy_photostudio` no aparece en la foto a 1440 ni a 390; `Patients` no deja hueco en la página.
- [ ] **Step 5: Commit** (si autorizado).

---

### Task 7: Agenda + contacto unificado

**Files:**
- Modify: `src/components/landing/Appointment.tsx` (solo presentación; handlers y estado sin cambios)
- Modify: `src/components/landing/Footer.tsx` (enlaces del menú = anclas de Task 2; quitar `Testimonios`)

**Interfaces:**
- Consumes: `contact` de `site.ts`, `services` (ya incluye `otras-cirugias`).

- [ ] **Step 1:** Rediseñar la sección `id="citas"`: fondo `horus` (morado) con el formulario en tarjeta blanca a la izquierda; a la derecha foto `/dra/bata-sentada-sonrisa.jpg` (`object-[50%_25%]`, sin marca de agua visible) con una tarjeta superpuesta de contacto: dirección, horario (`contact.hours`), teléfono, correo y una sola línea "Emergencias oculares 24/7". El mapa pasa debajo, a todo el ancho del contenedor, `h-[320px] rounded-2xl`. Título "Agenda tu cita" + "Completa tus datos y envíalos por WhatsApp. Te confirmamos en menos de 24 horas.".
- [ ] **Step 2:** Footer: menú con las anclas de Task 2; columna servicios desde `serviceCatalog` (títulos, `href="#servicios"`).
- [ ] **Step 3:** `npx tsc --noEmit -p . && npx eslint src && npx vitest run` → sin errores (los tests de `leads` siguen pasando sin cambios).
- [ ] **Step 4: Verificar en navegador:** enviar el formulario con datos válidos abre WhatsApp con el mensaje esperado (igual que antes) y el estado "Envía el mensaje en WhatsApp para confirmar" aparece; errores de validación siguen enfocando el primer campo inválido.
- [ ] **Step 5: Commit** (si autorizado).

---

### Task 8: Ensamblar la home y limpiar

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/components/landing/index.ts`
- Delete: `src/components/landing/Hero.tsx`, `Highlights.tsx`, `CTA.tsx`, `Services.tsx`, `Technology.tsx`, `Specialist.tsx`, `Testimonials.tsx` (conservar `Iris.tsx`, lo usa `/dra-yelin`)

- [ ] **Step 1:** `page.tsx` orden: `Header`, `LensHero`, `ServicesEditorial`, `TechnologyGallery`, `OpticaStrip`, `DoctorStory`, `Patients`, `Appointment`, `Footer`. `index.ts` exporta solo los componentes vigentes.
- [ ] **Step 2:** Borrar los archivos listados; `grep -rn` de cada nombre en `src` debe dar 0 resultados fuera de los borrados.
- [ ] **Step 3:** `npx tsc --noEmit -p . && npx eslint src && npx vitest run && npm run build` → todo pasa.
- [ ] **Step 4: Verificación final en navegador** (1720×1267, 1440×900, 390×844): recorrido completo de la home; anclas del menú; ninguna cifra inventada visible (`grep -n "99%\|+10k\|+500\|única clínica" src/components/landing` vacío); medición de cuadros en portada y galería; `/cirugias`, `/dra-yelin`, `/optica` cargan sin errores de consola.
- [ ] **Step 5: Commit** (si autorizado): `git commit -am "Assemble redesigned home and remove replaced sections"`
