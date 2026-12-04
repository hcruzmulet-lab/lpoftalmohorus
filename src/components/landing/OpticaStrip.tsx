import Link from "next/link";
import { ArrowRight, Eye, Glasses, Sparkles } from "lucide-react";

const steps = [
  { icon: Eye, label: "Examen visual" },
  { icon: Glasses, label: "Monturas" },
  { icon: Sparkles, label: "Lunas a tu medida" },
];

export function OpticaStrip() {
  return (
    <section id="optica" className="scroll-mt-20 bg-[#f3efe9] py-12 md:py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 md:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-md">
          <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-gold-ink">Óptica</p>
          <h2 className="mt-2 font-display text-2xl font-bold leading-snug tracking-[-0.02em] text-ink md:text-3xl">
            Mídete la vista y estrena lentes en el mismo lugar.
          </h2>
        </div>
        <ul className="flex flex-wrap gap-x-8 gap-y-4">
          {steps.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 text-[15px] font-semibold text-ink">
              <span className="grid size-10 place-items-center rounded-full bg-white text-gold-ink">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              {label}
            </li>
          ))}
        </ul>
        <Link
          href="/optica"
          className="inline-flex h-12 items-center gap-2 self-start rounded-full border border-ink/25 px-6 text-[15px] font-semibold text-ink transition-colors hover:border-ink hover:bg-white lg:self-auto"
        >
          Conoce la óptica <ArrowRight className="size-[18px]" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
