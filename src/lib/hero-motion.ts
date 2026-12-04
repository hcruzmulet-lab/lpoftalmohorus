// Estado de la portada "A través del lente" según el progreso del scroll (0 → 1).

export type HeroFrame = {
  scale: number;
  copy: number;
  doc: number;
  frame: number;
  reveal: number;
  /** El texto de entrada no se ve: sacarlo del foco y de los clics. */
  copyInert: boolean;
  /** La escena de la doctora aún no se ve: sacarla del foco y de los clics. */
  sceneInert: boolean;
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function withInert(f: Omit<HeroFrame, "copyInert" | "sceneInert">): HeroFrame {
  return { ...f, copyInert: f.copy < 0.05, sceneInert: f.reveal < 0.5 };
}

export function heroFrame(p: number, maxScale: number, reducedMotion: boolean): HeroFrame {
  // Con "reducir movimiento" no hay transición: se pasa de una escena a la otra.
  if (reducedMotion) {
    return p < 0.5
      ? withInert({ scale: 1, copy: 1, doc: 0, frame: 1, reveal: 0 })
      : withInert({ scale: maxScale, copy: 0, doc: 1, frame: 0, reveal: 1 });
  }
  return withInert({
    scale: Math.pow(maxScale, easeInOut(range(p, 0.1, 0.78))),
    copy: 1 - range(p, 0, 0.12),
    doc: range(p, 0.03, 0.16),
    frame: 1 - range(p, 0.36, 0.56),
    reveal: range(p, 0.72, 0.9),
  });
}
