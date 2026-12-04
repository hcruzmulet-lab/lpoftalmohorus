import type { ServiceId } from "@/components/landing/site";

/*
 * Contenido del sitio. Los textos son provisionales hasta recibir las respuestas
 * del cuestionario de la doctora; cambiar aquí actualiza la home y las campañas.
 */

export type ServiceEntry = {
  id: string;
  title: string;
  summary: string;
  details?: string[];
  image: string;
  imageAlt: string;
  formService: ServiceId;
};

export const serviceCatalog: ServiceEntry[] = [
  {
    id: "cataratas",
    title: "Cirugía de cataratas",
    summary:
      "Reemplazamos el cristalino opaco por un lente intraocular para que recuperes una visión nítida.",
    image: "/stock/cirugias-ojo.webp",
    imageAlt: "Primer plano de un ojo",
    formService: "cataratas",
  },
  {
    id: "laser",
    title: "Cirugía refractiva láser",
    summary:
      "Corregimos miopía, hipermetropía y astigmatismo para que dependas menos de tus lentes.",
    image: "/stock/optica-examen.webp",
    imageAlt: "Primer plano de un ojo verde",
    formService: "laser",
  },
  {
    id: "glaucoma",
    title: "Glaucoma",
    summary:
      "Diagnóstico temprano y tratamiento integral para preservar tu visión a largo plazo.",
    image: "/dra3.jpeg",
    imageAlt: "Examen de la vista con lámpara de hendidura",
    formService: "glaucoma",
  },
  {
    id: "pediatrica",
    title: "Oftalmología pediátrica",
    summary:
      "Detección y tratamiento de problemas visuales en los más pequeños, con paciencia y cariño.",
    image: "/modelo-ojo.jpg",
    imageAlt: "Modelo anatómico del ojo",
    formService: "pediatrica",
  },
  {
    id: "otras-cirugias",
    title: "Otras cirugías",
    summary:
      "Procedimientos de córnea, párpados y superficie ocular, con valoración previa de la doctora.",
    details: [
      "Pterigión",
      "Crosslinking",
      "Anillos corneales",
      "Blefaroplastia",
      "Tumores de párpado y conjuntiva",
      "Heridas de córnea y párpados",
    ],
    image: "/stock/cirugias-pareja.webp",
    imageAlt: "Pareja adulta caminando al aire libre",
    formService: "otras-cirugias",
  },
  {
    id: "valoracion",
    title: "Valoración visual completa",
    summary: "Agudeza visual, presión ocular y fondo de ojo en una sola visita.",
    image: "/dra/bata-mesa-sonrisa.jpg",
    imageAlt: "Dra. Yelín Vento Rojas sonriendo",
    formService: "valoracion",
  },
];

export type Equipment = { id: string; name: string; description: string; image?: string };

export const equipment: Equipment[] = [
  {
    id: "oct",
    name: "Tomografía de Coherencia Óptica (OCT)",
    description: "Imágenes de alta resolución de la retina para diagnósticos precisos.",
  },
  {
    id: "topografo",
    name: "Topógrafo corneal",
    description: "Mapeo 3D completo de la córnea para cirugías personalizadas.",
  },
  {
    id: "microscopio",
    name: "Microscopio quirúrgico",
    description: "Visualización de última generación para cirugías de precisión.",
    image: "/dr1.jpeg",
  },
  {
    id: "excimer",
    name: "Láser excímer",
    description: "Tecnología avanzada para correcciones refractivas exactas.",
  },
];

export type Credential = {
  title: string;
  description: string;
  icon: "graduation" | "award" | "globe" | "heart";
};

export const credentials: Credential[] = [
  {
    icon: "graduation",
    title: "Formación de excelencia",
    description: "Especialización en oftalmología en las mejores instituciones de Latinoamérica.",
  },
  {
    icon: "award",
    title: "Certificaciones internacionales",
    description: "Avalada por sociedades oftalmológicas de prestigio mundial.",
  },
  {
    icon: "globe",
    title: "Experiencia global",
    description: "Formación continua en centros de referencia internacional.",
  },
  {
    icon: "heart",
    title: "Enfoque humano",
    description: "Cada paciente es único y merece atención personalizada.",
  },
];

export const doctor = {
  name: "Dra. Yelín Vento Rojas",
  role: "Fundadora de OFTALMO HORUS Center",
  // Provisional: ampliar con años de trayectoria y formación cuando la doctora los confirme.
  bio: "La Dra. Vento Rojas es oftalmóloga y fundadora de OFTALMO HORUS Center. Su compromiso con cada persona la llevó a crear un centro con atención cercana y tecnología de diagnóstico, para acompañar a sus pacientes desde la primera consulta hasta su recuperación.",
  quote:
    "Mi misión es devolver la claridad visual a cada paciente, utilizando la mejor tecnología con un toque humano.",
};

export type Testimonial = {
  name: string;
  role: string;
  content: string;
  initials: string;
  /** Solo se muestran los testimonios reales, con permiso del paciente. */
  published: boolean;
};

// Provisionales de la propuesta: no publicar hasta reemplazarlos por reseñas reales.
export const testimonials: Testimonial[] = [
  {
    name: "María García",
    role: "Paciente de cirugía láser",
    content:
      "Después de 20 años usando lentes, la Dra. Yelín me devolvió la libertad visual. El procedimiento fue rápido y sin dolor. ¡Ahora veo mejor que nunca!",
    initials: "MG",
    published: false,
  },
  {
    name: "Carlos Mendoza",
    role: "Paciente de cataratas",
    content:
      "La atención en OFTALMO HORUS es de primer nivel. Desde la primera consulta me sentí en confianza. La cirugía de cataratas cambió mi vida completamente.",
    initials: "CM",
    published: false,
  },
  {
    name: "Ana Rodríguez",
    role: "Madre de paciente pediátrico",
    content:
      "Llevé a mi hijo por un problema de estrabismo. La Dra. Yelín fue increíblemente paciente y cariñosa. El tratamiento fue todo un éxito.",
    initials: "AR",
    published: false,
  },
  {
    name: "Roberto Pérez",
    role: "Paciente de glaucoma",
    content:
      "El diagnóstico temprano y el tratamiento del glaucoma me salvaron la visión. Eternamente agradecido con la Dra. Yelín y todo su equipo.",
    initials: "RP",
    published: false,
  },
];

export function publishedTestimonials(list: Testimonial[] = testimonials): Testimonial[] {
  return list.filter((t) => t.published);
}

export type Faq = { q: string; a: string };

// Borrador: validar con la Dra. antes del lanzamiento.
export const surgeryFaqs: Faq[] = [
  {
    q: "¿La cirugía duele?",
    a: "Se usa anestesia para que no sientas dolor durante el procedimiento. Después puede haber molestias leves que se controlan con las indicaciones que te damos.",
  },
  {
    q: "¿Cuánto dura la recuperación?",
    a: "Depende de la cirugía. En la valoración te explicamos los tiempos de tu caso y cuándo puedes volver a tus actividades.",
  },
  {
    q: "¿Necesito estudios antes?",
    a: "Sí. En la valoración definimos qué estudios necesitas para planificar la cirugía con seguridad.",
  },
  {
    q: "¿Cómo agendo?",
    a: "Completa el formulario y te escribimos por WhatsApp para coordinar tu valoración.",
  },
];

export type Step = { title: string; text: string };

// Borrador: validar con la Dra. antes del lanzamiento.
export const surgerySteps: Step[] = [
  { title: "Valoración", text: "Revisamos tu caso y te explicamos si la cirugía es para ti." },
  { title: "Estudios", text: "Medimos tu ojo con equipos de diagnóstico para planificar con precisión." },
  { title: "Cirugía", text: "La Dra. realiza el procedimiento con la técnica adecuada para tu caso." },
  { title: "Controles", text: "Te acompañamos en la recuperación hasta el alta." },
];

export const opticaSteps: Step[] = [
  { title: "Examen visual", text: "Medimos tu vista y revisamos la salud de tus ojos." },
  { title: "Elige tu montura", text: "Te asesoramos con la montura y las lunas para tu receta." },
  { title: "Retira tus lentes", text: "Te avisamos por WhatsApp cuando estén listos." },
];
