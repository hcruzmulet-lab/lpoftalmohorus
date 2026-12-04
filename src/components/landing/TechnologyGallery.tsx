"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Activity, Microscope, Scan, ScanEye, type LucideIcon } from "lucide-react";
import { equipment, type Equipment } from "@/lib/content";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  oct: ScanEye,
  topografo: Scan,
  microscopio: Microscope,
  excimer: Activity,
};

// Escritorio con movimiento permitido: la sección se fija y la pista avanza de lado.
const PIN_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

function Card({ item, index, className }: { item: Equipment; index: number; className?: string }) {
  const Icon = icons[item.id] ?? Scan;
  return (
    <article
      className={cn(
        "relative flex shrink-0 flex-col justify-end overflow-hidden rounded-3xl bg-white/[0.06] p-7 md:p-10",
        className,
      )}
    >
      {item.image ? (
        <>
          <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 56vw, 82vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        </>
      ) : (
        <>
          <span
            aria-hidden="true"
            className="absolute -right-4 -top-10 font-display text-[clamp(9rem,22vw,20rem)] font-extrabold leading-none tracking-[-0.06em] text-white/[0.05]"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <Icon aria-hidden="true" className="absolute left-7 top-7 size-14 stroke-[1.2] text-gold md:left-10 md:top-10 md:size-20" />
        </>
      )}
      <div className="relative">
        <p className="font-display text-sm font-bold text-gold">{String(index + 1).padStart(2, "0")}</p>
        <h3 className="mt-2 max-w-xl font-display text-[clamp(1.6rem,3vw,2.6rem)] font-bold leading-tight tracking-[-0.02em] text-white">
          {item.name}
        </h3>
        <p className="mt-3 max-w-md text-[16px] leading-relaxed text-white/75">{item.description}</p>
      </div>
    </article>
  );
}

function Heading() {
  return (
    <div>
      <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-gold">Tecnología</p>
      <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
        Diagnóstico preciso, cirugías seguras
      </h2>
    </div>
  );
}

export function TechnologyGallery() {
  const [pinned, setPinned] = useState(false);
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const media = window.matchMedia(PIN_QUERY);
    const sync = () => setPinned(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!pinned) return;
    const el = root.current;
    const box = stage.current;
    const strip = track.current;
    if (!el || !box || !strip) return;
    let frame = 0;
    let travel = 0;

    const layout = () => {
      travel = Math.max(0, strip.scrollWidth - box.clientWidth);
      el.style.setProperty("--travel", `${travel}px`);
    };
    const update = () => {
      frame = 0;
      const total = el.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total)) : 0;
      strip.style.transform = `translate3d(${-p * travel}px, 0, 0)`;
      if (counter.current) {
        counter.current.textContent = String(Math.round(p * (equipment.length - 1)) + 1).padStart(2, "0");
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      layout();
      onScroll();
    };

    layout();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      strip.style.transform = "";
    };
  }, [pinned]);

  const total = String(equipment.length).padStart(2, "0");

  if (pinned) {
    return (
      <section
        id="tecnologia"
        ref={root}
        className="relative bg-ink"
        style={{ height: "calc(100svh + var(--travel, 0px))" }}
      >
        <div ref={stage} className="sticky top-[72px] flex h-[calc(100svh-72px)] flex-col justify-center gap-10 overflow-hidden">
          <div className="mx-auto flex w-full max-w-7xl items-end justify-between px-6">
            <Heading />
            <p className="font-display text-lg font-bold text-white/60" aria-hidden="true">
              <span ref={counter} className="text-white">01</span> / {total}
            </p>
          </div>
          <div>
            <div ref={track} className="flex h-[min(60svh,620px)] gap-6 pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] pr-[8vw] will-change-transform">
              {equipment.map((item, i) => (
                <Card key={item.id} item={item} index={i} className="h-full w-[56vw] max-w-[860px]" />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="tecnologia" className="scroll-mt-20 bg-ink py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Heading />
        <p className="mt-4 text-[15px] text-white/60">Desliza para ver los equipos →</p>
      </div>
      <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:px-6 [scrollbar-width:none]">
        {equipment.map((item, i) => (
          <Card key={item.id} item={item} index={i} className="h-[440px] w-[82vw] max-w-[560px] snap-center" />
        ))}
      </div>
    </section>
  );
}
