"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { heroFrame } from "@/lib/hero-motion";

/*
 * Portada "A través del lente".
 * La palabra se desplaza despacio detrás de los lentes: blanca afuera, oscura dentro de los cristales.
 * Al hacer scroll, la cámara entra por el cristal derecho y del otro lado está la doctora,
 * con la cara centrada en el cristal desde el primer momento.
 *
 * Rendimiento: solo se animan transform y opacity. El cristal que crece es un círculo con
 * overflow oculto que escala; su contenido se escala al revés (1/s) para quedar quieto.
 */

const WORD = "Claridad";
// SVG de los lentes (viewBox 600×220): cristales en x=150 y x=450, y=110, radio interior 90.
const LENS_R = 90 / 600;
const LENS_DX = 150 / 600;
const GLASSES_RATIO = 220 / 600;
// Retrato (854×1280): centro de la cara en proporción del ancho y alto de la foto.
const PHOTO_RATIO = 854 / 1280;
const FACE_X = 0.47;
const FACE_Y = 0.33;

const clamp = (v: number) => Math.min(1, Math.max(0, v));

function Glasses() {
  return (
    <svg viewBox="0 0 600 220" fill="none" className="block size-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="lh-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e3a6" />
          <stop offset=".28" stopColor="#c9a04a" />
          <stop offset=".5" stopColor="#8d6722" />
          <stop offset=".72" stopColor="#e6c676" />
          <stop offset="1" stopColor="#9c7630" />
        </linearGradient>
        <radialGradient id="lh-lens" cx=".42" cy=".38" r=".65">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".78" stopColor="#dfe3f2" stopOpacity=".1" />
          <stop offset="1" stopColor="#b9bfd6" stopOpacity=".32" />
        </radialGradient>
        <linearGradient id="lh-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".38" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="lh-clip-l"><circle cx="150" cy="110" r="90" /></clipPath>
        <clipPath id="lh-clip-r"><circle cx="450" cy="110" r="90" /></clipPath>
      </defs>

      <path d="M58 92 C40 86 22 82 6 80" stroke="url(#lh-gold)" strokeWidth="4" strokeLinecap="round" />
      <path d="M542 92 C560 86 578 82 594 80" stroke="url(#lh-gold)" strokeWidth="4" strokeLinecap="round" />
      <rect x="52" y="86" width="12" height="10" rx="3" fill="url(#lh-gold)" />
      <rect x="536" y="86" width="12" height="10" rx="3" fill="url(#lh-gold)" />

      {[150, 450].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="110" r="90" fill="url(#lh-lens)" />
          {/* Destello de luz que cruza el cristal */}
          <g clipPath={`url(#lh-clip-${cx === 150 ? "l" : "r"})`}>
            <g transform={`rotate(24 ${cx} 110)`}>
              <rect className="lens-sheen" x={cx - 150} y="-30" width="70" height="280" fill="url(#lh-sheen)" />
            </g>
          </g>
          <path
            d={`M${cx - 62} 78 A72 72 0 0 1 ${cx - 6} 40`}
            stroke="#fff"
            strokeWidth="7"
            strokeLinecap="round"
            opacity=".22"
          />
          <path
            d={`M${cx - 58} 76 A68 68 0 0 1 ${cx - 14} 46`}
            stroke="#fff"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity=".85"
          />
          <circle cx={cx} cy="110" r="92" stroke="url(#lh-gold)" strokeWidth="5" />
          <circle cx={cx} cy="110" r="89.2" stroke="#5b4214" strokeOpacity=".35" strokeWidth="1" />
          <path
            d={`M${cx - 80} 66 A92 92 0 0 1 ${cx + 20} 19`}
            stroke="#fff8e1"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity=".9"
          />
        </g>
      ))}

      <path d="M241 96 Q300 62 359 96" stroke="url(#lh-gold)" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M243 103 Q300 84 357 103" stroke="url(#lh-gold)" strokeWidth="2" strokeLinecap="round" opacity=".8" />
      <path d="M246 118 C254 124 258 130 262 136" stroke="url(#lh-gold)" strokeWidth="1.8" />
      <path d="M354 118 C346 124 342 130 338 136" stroke="url(#lh-gold)" strokeWidth="1.8" />
      <ellipse cx="264" cy="146" rx="6" ry="11" fill="#fff" fillOpacity=".4" stroke="#a88a4a" strokeOpacity=".55" />
      <ellipse cx="336" cy="146" rx="6" ry="11" fill="#fff" fillOpacity=".4" stroke="#a88a4a" strokeOpacity=".55" />
    </svg>
  );
}

export function LensHero() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const box = stage.current;
    if (!el || !box) return;
    let frame = 0;
    let maxScale = 12;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const layout = () => {
      const W = box.clientWidth;
      const H = box.clientHeight;
      const wide = W >= 768;
      const gw = wide ? Math.min(W * 0.66, H * 1.3, 1200) : Math.min(W * 0.92, 560);
      const gh = gw * GLASSES_RATIO;
      const cy = H * (wide ? 0.46 : 0.44);
      const rx = W / 2 + gw * LENS_DX;
      const r = gw * LENS_R;
      const fs = wide ? Math.min(W * 0.24, H * 0.4, 440) : W * 0.23;
      // Retrato: la cara cae en el centro del cristal derecho
      const ph = H * (W >= 1024 ? 1.3 : 0.85);
      const pw = ph * PHOTO_RATIO;
      const px = rx - pw * FACE_X;
      const py = cy - ph * FACE_Y;
      maxScale = (Math.hypot(Math.max(rx, W - rx), Math.max(cy, H - cy)) / r) * 1.1;

      const vars: Record<string, number> = { W, H, gw, gh, cy, r, fs, ph, pw, px, py, rx, lx: W / 2 - gw * LENS_DX };
      for (const [k, v] of Object.entries(vars)) el.style.setProperty(`--${k}`, `${v}px`);
    };

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = total > 0 ? clamp(-rect.top / total) : 0;

      const f = heroFrame(p, maxScale, reduced.matches);
      const st = el.style;
      st.setProperty("--s", f.scale.toFixed(4));
      st.setProperty("--inv", (1 / f.scale).toFixed(5));
      st.setProperty("--copy", f.copy.toFixed(3));
      st.setProperty("--doc", f.doc.toFixed(3));
      st.setProperty("--frame", f.frame.toFixed(3));
      st.setProperty("--reveal", f.reveal.toFixed(3));
      // Lo que no se ve no recibe foco ni clics.
      if (intro.current) intro.current.inert = f.copyInert;
      if (scene.current) scene.current.inert = f.sceneInert;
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
    reduced.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      reduced.removeEventListener("change", onScroll);
    };
  }, []);

  return (
    <section id="inicio" ref={root} className="lens-hero relative h-[230svh]">
      <div ref={stage} className="lens-stage sticky top-[72px] h-[calc(100svh-72px)] overflow-hidden">
        {/* Palabra: afuera blanca, dentro de los cristales oscura. Ambas capas se desplazan igual. */}
        <div className="lens-zoom lens-frame absolute inset-0">
          <div className="lens-word-layer">
            <p aria-hidden="true" className="lens-word lens-word--out">{WORD}</p>
          </div>
          <div className="lens-word-layer lens-word-layer--in">
            <p aria-hidden="true" className="lens-word lens-word--in">{WORD}</p>
          </div>
        </div>

        {/* Lo que se ve a través del cristal derecho: la doctora */}
        <div className="lens-portal">
          <div className="lens-portal-inner lens-scene">
            <Image
              src="/dra-retrato.jpg"
              alt="Dra. Yelín Vento Rojas, oftalmóloga, con bata blanca"
              width={854}
              height={1280}
              priority
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="lens-photo"
            />
            <div className="lens-scene-fade" aria-hidden="true" />
            <div ref={scene} inert className="lens-reveal lens-scene-copy">
              <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-horus-deep">
                Dra. Yelín Vento Rojas · Oftalmóloga
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.1rem,4.4vw,4.1rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink">
                Tu visión, <em className="not-italic text-horus">en manos</em> de quien te cuida.
              </h2>
              <p className="mt-5 hidden max-w-md text-lg leading-relaxed text-ink-soft sm:block">
                Cirugía de cataratas, corrección láser, glaucoma, oftalmología
                pediátrica y óptica en Quito.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#citas"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-horus px-6 text-[15px] font-semibold text-white transition-colors hover:bg-horus-deep"
                >
                  Agendar valoración <ArrowRight className="size-[18px]" aria-hidden="true" />
                </a>
                <a
                  href="#doctora"
                  className="inline-flex h-12 items-center rounded-full border border-ink/25 bg-white/40 px-6 text-[15px] font-semibold text-ink transition-colors hover:border-ink/50"
                >
                  Conocer a la doctora
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Los lentes */}
        <div className="lens-zoom lens-frame pointer-events-none absolute inset-0">
          <div className="lens-shadow" />
          <div className="lens-glasses">
            <Glasses />
          </div>
        </div>

        {/* Texto de entrada */}
        <p className="lens-copy lens-kicker pointer-events-none absolute inset-x-0 text-center text-[12px] font-semibold uppercase tracking-[0.32em] text-ink-soft md:text-[13px]">
          OFTALMO HORUS Center · Quito
        </p>
        <div ref={intro} className="lens-copy lens-foot absolute inset-x-0 px-4 text-center">
          <h1 className="mx-auto max-w-xl text-[17px] leading-relaxed text-ink-soft md:text-lg">
            Vea la vida con claridad, en manos de la Dra. Yelín Vento Rojas.
          </h1>
          <a
            href="#citas"
            className="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-white transition-colors hover:bg-horus"
          >
            Agendar valoración <ArrowRight className="size-[18px]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
