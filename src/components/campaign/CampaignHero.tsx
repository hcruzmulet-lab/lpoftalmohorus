import Image from "next/image";
import type { ReactNode } from "react";

/** Portada de campaña: texto y foto a la izquierda, formulario a la derecha (#formulario). */
export function CampaignHero({
  kicker,
  title,
  lead,
  image,
  imageAlt,
  imagePosition = "50% 30%",
  children,
}: {
  kicker: string;
  title: ReactNode;
  lead: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  children: ReactNode;
}) {
  return (
    <section className="bg-[#f3efe9]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:py-16">
        <div>
          <p className="rise text-[13px] font-semibold uppercase tracking-[0.26em] text-horus">{kicker}</p>
          <h1
            className="rise mt-3 font-display text-[clamp(2.3rem,4.6vw,4rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-ink"
            style={{ "--d": "60ms" } as React.CSSProperties}
          >
            {title}
          </h1>
          <p
            className="rise mt-5 max-w-xl text-lg leading-relaxed text-ink-soft"
            style={{ "--d": "120ms" } as React.CSSProperties}
          >
            {lead}
          </p>
          <div
            className="rise relative mt-8 aspect-[16/10] max-w-xl overflow-hidden rounded-3xl bg-[#c1b9af]"
            style={{ "--d": "180ms" } as React.CSSProperties}
          >
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
              style={{ objectPosition: imagePosition }}
            />
          </div>
        </div>
        <div id="formulario" className="scroll-mt-24">
          {children}
        </div>
      </div>
    </section>
  );
}
