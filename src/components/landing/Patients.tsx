import { Star } from "lucide-react";
import { publishedTestimonials, type Testimonial } from "@/lib/content";

function Card({ t, hidden = false }: { t: Testimonial; hidden?: boolean }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="flex w-[min(86vw,400px)] shrink-0 flex-col rounded-2xl bg-horus-mist p-7"
    >
      <span className="flex gap-0.5" aria-label="5 de 5 estrellas">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="size-4 fill-gold text-gold" aria-hidden="true" />
        ))}
      </span>
      <blockquote className="mt-4 flex-1 text-[16px] leading-relaxed text-ink">&ldquo;{t.content}&rdquo;</blockquote>
      <figcaption className="mt-6">
        <span className="block font-semibold text-ink">{t.name}</span>
        <span className="block text-sm text-ink-soft">{t.role}</span>
      </figcaption>
    </figure>
  );
}

// Solo aparece cuando hay reseñas reales publicadas (ver `published` en src/lib/content.ts).
export function Patients() {
  const list = publishedTestimonials();
  if (list.length === 0) return null;

  return (
    <section id="pacientes" className="overflow-hidden bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="max-w-xl font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink">
          Lo que dicen nuestros pacientes
        </h2>
      </div>
      <div className="mt-12 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <div className="animate-marquee flex w-max gap-5 pl-5 motion-reduce:w-auto motion-reduce:overflow-x-auto motion-reduce:pb-4">
          {list.map((t) => (
            <Card key={t.name} t={t} />
          ))}
          {list.map((t) => (
            <Card key={`dup-${t.name}`} t={t} hidden />
          ))}
        </div>
      </div>
    </section>
  );
}
