"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Hace aparecer su contenido (o cada hijo directo, con `stagger`) al entrar en pantalla.
 * El contenido es visible por defecto: solo se oculta si hay JS, movimiento permitido
 * y el elemento todavía está fuera de la pantalla.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  stagger,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** ms entre hijos directos; si se omite, se anima el bloque completo. */
  stagger?: number;
  as?: "div" | "ul" | "ol";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (root.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    const targets = stagger ? (Array.from(root.children) as HTMLElement[]) : [root];
    targets.forEach((el, i) => {
      el.style.setProperty("--reveal-delay", `${delay + (stagger ?? 0) * i}ms`);
      el.classList.add("reveal-pending");
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        targets.forEach((el) => el.classList.add("reveal-in"));
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [delay, stagger]);

  return (
    <Tag ref={ref as React.Ref<never>} className={cn(className)}>
      {children}
    </Tag>
  );
}
