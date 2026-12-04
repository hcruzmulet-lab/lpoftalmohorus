import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CalendarCheck } from "lucide-react";
import { LeadForm } from "@/components/campaign/LeadForm";
import { DoctorStory } from "@/components/landing/DoctorStory";
import { drYelinFeatured, realSocialProfiles } from "@/lib/campaigns";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Dra. Yelín Vento Rojas | Oftalmóloga en Quito",
  description:
    "Oftalmóloga y fundadora de OFTALMO HORUS Center. Síguela en redes y agenda tu consulta.",
  openGraph: {
    title: "Dra. Yelín Vento Rojas, oftalmóloga",
    description: "Síguela en redes y agenda tu consulta en OFTALMO HORUS Center.",
    images: ["/dra/bata-sillon-cerca.jpg"],
    locale: "es_EC",
    type: "profile",
  },
};

export default function DraYelinPage() {
  // Las redes aparecen cuando estén cargados los perfiles reales.
  const social = realSocialProfiles();
  return (
    <>
      {/* Portada */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-16">
          <div>
            <p className="rise text-[13px] font-semibold uppercase tracking-[0.26em] text-horus">Oftalmóloga · Quito</p>
            <h1
              className="rise mt-3 font-display text-[clamp(2.6rem,5.4vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink"
              style={{ "--d": "60ms" } as React.CSSProperties}
            >
              Dra. Yelín <span className="text-horus">Vento Rojas</span>
            </h1>
            <p className="rise mt-3 text-lg font-medium text-ink" style={{ "--d": "120ms" } as React.CSSProperties}>
              Fundadora de OFTALMO HORUS Center
            </p>
            <p
              className="rise mt-5 max-w-xl text-lg leading-relaxed text-ink-soft"
              style={{ "--d": "180ms" } as React.CSSProperties}
            >
              Aquí comparto cómo cuidar tus ojos. Si necesitas una consulta, escríbeme y te atendemos en Quito.
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={{ "--d": "240ms" } as React.CSSProperties}>
              <a
                href="#formulario"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-horus px-6 text-[15px] font-semibold text-white transition-colors hover:bg-horus-deep"
              >
                <CalendarCheck className="size-[18px]" aria-hidden="true" />
                Agendar consulta
              </a>
              {social.map((s) => (
                <a
                  key={s.network}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-1.5 rounded-full border border-ink/20 px-5 text-[15px] font-semibold text-ink transition-colors hover:border-ink/50 hover:bg-white"
                >
                  {s.network}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div className="rise relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#c1b9af]" style={{ "--d": "120ms" } as React.CSSProperties}>
            {/* Recorte por encima de la marca de agua del estudio */}
            <Image
              src="/dra/bata-sillon-cerca.jpg"
              alt="Dra. Yelín Vento Rojas sentada, con bata blanca"
              fill
              priority
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover object-[50%_25%]"
            />
          </div>
        </div>
      </section>

      <DoctorStory id="trayectoria" ctaHref="#formulario" />

      {/* Contenido destacado (oculto si no hay enlaces) */}
      {drYelinFeatured.length > 0 && (
        <section className="bg-ink py-16 text-white md:py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold tracking-[-0.03em]">
              Lo último en sus redes
            </h2>
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {drYelinFeatured.map((f) => (
                <li key={f.url}>
                  <a
                    href={f.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-full flex-col justify-between gap-6 rounded-3xl bg-white/[0.06] p-7 transition-colors hover:bg-white/[0.1]"
                  >
                    <span className="font-display text-xl font-bold">{f.title}</span>
                    <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-gold">
                      Ver publicación
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Redes */}
      {social.length > 0 && (
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-horus">Redes</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold tracking-[-0.03em] text-ink">
            Síguela en redes
          </h2>
          <Reveal as="ul" stagger={90} className="mt-10 grid gap-4 sm:grid-cols-3">
            {social.map((s) => (
              <li key={s.network}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-3xl bg-[#f3efe9] p-6 transition-transform duration-300 hover:-translate-y-1"
                >
                  <span>
                    <span className="block font-display text-lg font-bold text-ink">{s.network}</span>
                    <span className="block text-[15px] text-ink-soft">{s.handle}</span>
                  </span>
                  <ArrowRight className="size-5 text-horus" aria-hidden="true" />
                </a>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
      )}

      {/* Formulario */}
      <section className="bg-horus py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-white/70">Consulta</p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.6rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white">
              Agenda tu consulta con la Dra. Yelín
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85">
              Déjanos tus datos y te escribimos por WhatsApp para coordinar el día y la hora.
            </p>
          </div>
          <div id="formulario">
            <LeadForm campaign="dra-yelin" />
          </div>
        </div>
      </section>
    </>
  );
}
