"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { serviceCatalog, type ServiceEntry } from "@/lib/content";
import { selectService } from "./site";
import { cn } from "@/lib/utils";
import { nextOpenRow } from "@/lib/service-rows";

// Solo con puntero que hace hover (escritorio) el hover y el foco abren filas.
const HOVER_QUERY = "(min-width: 1024px) and (hover: hover)";

function BookButton({ entry, className }: { entry: ServiceEntry; className?: string }) {
  return (
    <a
      href="#citas"
      onClick={() => selectService(entry.formService)}
      className={cn(
        "inline-flex h-12 items-center gap-2 rounded-full bg-horus px-6 text-[15px] font-semibold text-white transition-colors hover:bg-horus-deep",
        className,
      )}
    >
      Agendar este servicio <ArrowRight className="size-[18px]" aria-hidden="true" />
    </a>
  );
}

function Chips({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((d) => (
        <li key={d} className="rounded-full border border-ink/15 px-3 py-1 text-[13px] text-ink-soft">
          {d}
        </li>
      ))}
    </ul>
  );
}

export function ServicesEditorial() {
  const [open, setOpen] = useState(serviceCatalog[0].id);
  const [hoverCapable, setHoverCapable] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(HOVER_QUERY);
    const sync = () => setHoverCapable(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const current = serviceCatalog.find((s) => s.id === open) ?? serviceCatalog[0];

  return (
    <section id="servicios" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-end gap-6 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-horus">Especialidades</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink">
              Cuidamos cada etapa de tu visión
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-ink-soft lg:justify-self-end">
            Desde una valoración completa hasta cirugía, con la misma doctora acompañándote en cada paso.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <ul className="self-start border-b border-line">
            {serviceCatalog.map((entry, i) => {
              const isOpen = entry.id === open;
              return (
                <li key={entry.id} className="border-t border-line">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`servicio-${entry.id}`}
                    onClick={() => setOpen((current) => nextOpenRow(current, entry.id, hoverCapable))}
                    onMouseEnter={hoverCapable ? () => setOpen(entry.id) : undefined}
                    onFocus={hoverCapable ? () => setOpen(entry.id) : undefined}
                    className="group flex w-full items-center gap-5 py-5 text-left md:py-6"
                  >
                    <span className="w-8 shrink-0 font-display text-sm font-bold text-gold-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "flex-1 font-display text-[clamp(1.5rem,3vw,2.5rem)] font-bold leading-tight tracking-[-0.02em] transition-colors duration-300",
                        isOpen ? "text-ink" : "text-ink/35 group-hover:text-ink/70",
                      )}
                    >
                      {entry.title}
                    </span>
                    <Plus
                      aria-hidden="true"
                      className={cn(
                        "size-6 shrink-0 transition-[transform,color] duration-300",
                        isOpen ? "rotate-45 text-horus" : "text-ink/35",
                      )}
                    />
                  </button>

                  {/* Móvil: el contenido se abre debajo de su fila */}
                  {isOpen && (
                    <div id={`servicio-${entry.id}`} className="pb-7 lg:hidden">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                        <Image src={entry.image} alt={entry.imageAlt} fill sizes="100vw" className="object-cover" />
                      </div>
                      <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{entry.summary}</p>
                      <Chips items={entry.details} />
                      <BookButton entry={entry} className="mt-6" />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Escritorio: panel fijo con la imagen y el detalle del servicio abierto */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-horus-mist">
                {serviceCatalog.map((entry) => (
                  <Image
                    key={entry.id}
                    src={entry.image}
                    alt={entry.id === current.id ? entry.imageAlt : ""}
                    fill
                    sizes="(min-width: 1024px) 520px, 0px"
                    className={cn(
                      "object-cover transition-opacity duration-300 motion-reduce:transition-none",
                      entry.id === current.id ? "opacity-100" : "opacity-0",
                    )}
                  />
                ))}
              </div>
              <div aria-live="polite" className="mt-6">
                <p className="text-[17px] leading-relaxed text-ink-soft">{current.summary}</p>
                <Chips items={current.details} />
                <BookButton entry={current} className="mt-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
