import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { LeadForm } from "@/components/campaign/LeadForm";
import { InterestButton } from "@/components/campaign/InterestButton";
import { CampaignHero } from "@/components/campaign/CampaignHero";
import { ProcessSteps } from "@/components/campaign/ProcessSteps";
import { opticaPromo } from "@/lib/campaigns";
import { opticaSteps } from "@/lib/content";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Óptica en Quito: examen visual y lentes | OFTALMO HORUS",
  description:
    "Mídete la vista con especialistas y elige tus monturas y lunas en la óptica de OFTALMO HORUS Center.",
  openGraph: {
    title: "Mídete la vista y estrena lentes",
    description: "Examen visual, monturas y lunas en OFTALMO HORUS Center, Quito.",
    images: ["/stock/optica-lentes-nuevos.webp"],
    locale: "es_EC",
    type: "website",
  },
};

// Confirmar con la óptica los tipos de lunas que vende.
// Fotos: StockSnap CC0 (ver docs/stock-credits.md).
const offer: {
  image: string;
  alt: string;
  interest: string;
  title: string;
  text: string;
  chips?: string[];
}[] = [
  { image: "/stock/optica-examen.webp", alt: "Primer plano de un ojo verde", interest: "examen", title: "Examen visual", text: "Medimos tu vista con equipos de diagnóstico y te entregamos tu receta." },
  { image: "/stock/optica-monturas.webp", alt: "Montura de lentes negra sobre una mesa", interest: "lentes-receta", title: "Monturas", text: "Elige la montura que va contigo, con asesoría para tu rostro y tu receta." },
  { image: "/stock/optica-lunas.webp", alt: "Lentes de lectura dorados sobre una libreta", interest: "lentes-receta", title: "Lunas para cada necesidad", text: "Elige el tratamiento según tu receta y tu día a día.", chips: ["Antirreflejo", "Filtro de luz azul", "Fotocromáticas", "Progresivas"] },
];

export default function OpticaPage() {
  return (
    <>
      <CampaignHero
        kicker="Óptica · Quito"
        title={
          <>
            Mídete la vista y <span className="text-horus">estrena lentes</span>
          </>
        }
        lead="Examen visual con especialistas, monturas y lunas en un solo lugar, dentro de un centro oftalmológico."
        image="/stock/optica-lentes-nuevos.webp"
        imageAlt="Mujer sonriendo mientras muestra sus lentes nuevos"
        imagePosition="50% 35%"
      >
        <LeadForm campaign="optica" title="Reserva tu examen visual" />
      </CampaignHero>

      {/* Promoción: solo si está definida */}
      {opticaPromo && (
        <section className="bg-horus py-12 text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between md:px-6">
            <p className="max-w-3xl font-display text-2xl font-extrabold tracking-[-0.02em] md:text-3xl">{opticaPromo}</p>
            <a
              href="#formulario"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-horus transition-colors hover:bg-gold hover:text-ink"
            >
              Quiero la promoción
              <ArrowRight className="size-[18px]" aria-hidden="true" />
            </a>
          </div>
        </section>
      )}

      {/* Qué incluye */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-gold-ink">Óptica</p>
          <h2 className="mt-3 max-w-2xl font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink">
            Todo para ver bien, en un solo lugar
          </h2>
          <Reveal as="ul" stagger={90} className="mt-12 grid gap-5 md:grid-cols-3">
            {offer.map((o) => (
              <li key={o.title} className="group flex flex-col overflow-hidden rounded-3xl bg-[#f3efe9]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={o.image}
                    alt={o.alt}
                    fill
                    sizes="(min-width: 768px) 400px, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-xl font-bold tracking-[-0.01em] text-ink">{o.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{o.text}</p>
                  {o.chips && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {o.chips.map((chip) => (
                        <li key={chip} className="rounded-full border border-ink/15 bg-white px-3 py-1 text-[13px] text-ink-soft">
                          {chip}
                        </li>
                      ))}
                    </ul>
                  )}
                  <span className="flex-1" aria-hidden="true" />
                  <InterestButton
                    campaign="optica"
                    interest={o.interest}
                    className="mt-6 inline-flex items-center gap-1.5 self-start text-[15px] font-semibold text-horus hover:text-horus-deep"
                  >
                    Me interesa
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </InterestButton>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <ProcessSteps title="Tus lentes en tres pasos" steps={opticaSteps} />

      {/* Cierre */}
      <section className="bg-[#f3efe9] py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink">
              ¿Hace cuánto no te mides la vista?
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
              Si ves borroso, te cansas al leer o tus lentes ya no te sirven, es momento de un examen.
            </p>
          </div>
          <LeadForm campaign="optica" />
        </div>
      </section>
    </>
  );
}
