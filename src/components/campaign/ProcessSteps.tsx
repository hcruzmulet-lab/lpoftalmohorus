import type { Step } from "@/lib/content";
import { Reveal } from "@/components/motion/Reveal";

export function ProcessSteps({ title, steps }: { title: string; steps: Step[] }) {
  return (
    <section className="bg-ink py-16 text-white md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-gold">Paso a paso</p>
        <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
          {title}
        </h2>
        <Reveal
          as="ol"
          stagger={140}
          className={`mt-12 grid gap-10 sm:grid-cols-2 lg:gap-0 ${steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
        >
          {steps.map((step, i) => (
            <li key={step.title} className="relative pt-6 lg:pr-10">
              <span aria-hidden="true" className="process-line absolute inset-x-0 top-0 h-0.5 bg-gold/70" />
              <p className="font-display text-sm font-bold text-gold">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-display text-xl font-bold">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/75">{step.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
