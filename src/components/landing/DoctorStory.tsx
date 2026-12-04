import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { credentials, doctor } from "@/lib/content";
import { Reveal } from "@/components/motion/Reveal";
import { credentialIcons } from "./credentialIcons";

export function DoctorStory({ id = "doctora", ctaHref = "#citas" }: { id?: string; ctaHref?: string } = {}) {
  return (
    <section id={id} className="bg-[#f3efe9] py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#c1b9af]">
            {/* El recorte deja fuera la marca de agua del estudio, en el borde inferior de la foto */}
            <Image
              src="/dra/bata-sillon-seria.jpg"
              alt="Dra. Yelín Vento Rojas sentada en un sillón, con bata blanca"
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
        </Reveal>

        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-horus">La doctora</p>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.6rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-ink">
            {doctor.name}
          </h2>
          <p className="mt-2 text-lg font-medium text-horus">{doctor.role}</p>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft">{doctor.bio}</p>

          <blockquote className="mt-8 border-l-2 border-gold pl-6">
            <p className="font-display text-[clamp(1.25rem,2vw,1.6rem)] font-semibold leading-snug tracking-[-0.01em] text-ink">
              &ldquo;{doctor.quote}&rdquo;
            </p>
          </blockquote>

          <Reveal as="ul" stagger={90} className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {credentials.map((c) => {
              const Icon = credentialIcons[c.icon];
              return (
                <li key={c.title} className="flex items-start gap-4">
                  <Icon className="mt-0.5 size-6 shrink-0 stroke-[1.5] text-gold-ink" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-ink">{c.title}</span>
                    <span className="mt-1 block text-[15px] leading-snug text-ink-soft">{c.description}</span>
                  </span>
                </li>
              );
            })}
          </Reveal>

          <a
            href={ctaHref}
            className="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-horus px-6 text-[15px] font-semibold text-white transition-colors hover:bg-horus-deep"
          >
            Agendar consulta con la doctora <ArrowRight className="size-[18px]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
