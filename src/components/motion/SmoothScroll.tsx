"use client";

import { ReactLenis } from "lenis/react";
import { useEffect, useState } from "react";

// Scroll suavizado en todo el sitio; se desactiva si el usuario pide menos movimiento.
export function SmoothScroll() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(!media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  if (!enabled) return null;
  return <ReactLenis root options={{ autoRaf: true, lerp: 0.09, anchors: { offset: -80 } }} />;
}
