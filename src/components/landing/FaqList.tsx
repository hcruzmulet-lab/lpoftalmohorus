import { Plus } from "lucide-react";
import type { Faq } from "@/lib/content";

export function FaqList({ items, title }: { items: Faq[]; title?: string }) {
  return (
    <div className="mx-auto max-w-3xl">
      {title && (
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink">
          {title}
        </h2>
      )}
      <div className={title ? "mt-10 border-b border-line" : "border-b border-line"}>
        {items.map((f) => (
          <details key={f.q} className="group border-t border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-lg font-bold text-ink md:text-xl [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus
                aria-hidden="true"
                className="size-5 shrink-0 text-ink/40 transition-transform duration-300 group-open:rotate-45 group-open:text-horus motion-reduce:transition-none"
              />
            </summary>
            <p className="-mt-2 pb-6 pr-10 text-[16px] leading-relaxed text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
