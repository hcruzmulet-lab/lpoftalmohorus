import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { LeadForm } from "@/components/campaign/LeadForm";
import { InterestButton } from "@/components/campaign/InterestButton";
import { CampaignHero } from "@/components/campaign/CampaignHero";
import { ProcessSteps } from "@/components/campaign/ProcessSteps";
import { FaqList } from "@/components/landing/FaqList";
import { campaigns } from "@/lib/campaigns";
import { surgeryFaqs, surgerySteps } from "@/lib/content";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Cirugía ocular en Quito | Dra. Yelín Vento Rojas",
  description:
    "Catarata, pterigión, cirugía refractiva, queratocono, blefaroplastia y más. Agenda tu valoración con la Dra. Yelín Vento Rojas.",
  openGraph: {
    title: "Cirugía ocular con la Dra. Yelín Vento Rojas",
    description: "Agenda tu valoración quirúrgica en OFTALMO HORUS Center, Quito.",
    images: ["/dr1.jpeg"],
    locale: "es_EC",
    type: "website",
  },
};

const surgeries = campaigns.cirugias.interests.filter((i) => i.description);

export default function CirugiasPage() {
  return (
    <>
      <CampaignHero
        kicker="Cirugía ocular · Quito"
        title={
          <>
            Cirugía ocular con la <span className="text-horus">Dra. Yelín Vento Rojas</span>
          </>
        }
        lead="Catarata, pterigión, cirugía refractiva, queratocono y cirugía de párpados en Quito. Agenda tu valoración y te explicamos tu caso."
        image="/dra/bata-inclinada-sonrisa.jpg"
        imageAlt="Dra. Yelín Vento Rojas sonriendo, con bata blanca"
        imagePosition="50% 22%"
      >
        <LeadForm campaign="cirugias" title="Agenda tu valoración" />
      </CampaignHero>

      {/* Cirugías */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-horus">Procedimientos</p>
          <h2 className="mt-3 max-w-2xl font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink">
            Cirugías que realizamos
          </h2>
          <Reveal as="ol" stagger={60} className="mt-12 grid border-b border-line md:grid-cols-2 md:gap-x-12">
            {surgeries.map((s, i) => (
              <li key={s.id} className="flex gap-5 border-t border-line py-7">
                <span className="w-8 shrink-0 pt-1 font-display text-sm font-bold text-gold-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-1 flex-col">
                  <h3 className="font-display text-xl font-bold tracking-[-0.01em] text-ink md:text-2xl">{s.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{s.description}</p>
                  <InterestButton
                    campaign="cirugias"
                    interest={s.id}
                    className="mt-4 inline-flex items-center gap-1.5 self-start text-[15px] font-semibold text-horus hover:text-horus-deep"
                  >
                    Quiero valoración
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </InterestButton>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <ProcessSteps title="Así es el camino a tu cirugía" steps={surgerySteps} />

      <section className="bg-[#f3efe9] px-4 py-16 md:px-6 md:py-20">
        <FaqList items={surgeryFaqs} title="Preguntas frecuentes" />
      </section>

      {/* Cierre */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src="/dr1.jpeg"
              alt="La Dra. Vento Rojas trabajando con el microscopio quirúrgico"
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          </Reveal>
          <LeadForm campaign="cirugias" title="Da el primer paso hoy" surface="mist" />
        </div>
      </section>
    </>
  );
}
