import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Logo } from "@/components/landing/Logo";
import { contact } from "@/components/landing/site";
import { realSocialProfiles } from "@/lib/campaigns";

const helloLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola, quisiera información.")}`;

export function CampaignHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
        <Link href="/" aria-label="OFTALMO HORUS Center, ir al sitio principal">
          <Logo />
        </Link>
        <a
          href={helloLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-horus px-5 text-sm font-semibold text-white transition-colors hover:bg-horus-deep"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Escríbenos</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
      </div>
    </header>
  );
}

export function CampaignFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-12 md:px-6">
        <Logo inverted />
        <p className="text-[15px] leading-relaxed text-white/70">
          {contact.addressLine}, {contact.city}
          <br />
          {contact.hours[0]} · {contact.hours[1]} · Emergencias 24/7
        </p>
        <div className="flex flex-col gap-4 md:items-end">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {realSocialProfiles().map((s) => (
              <li key={s.network}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[15px] text-white/70 transition-colors hover:text-white"
                >
                  {s.network}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <Link href="/" className="text-[15px] font-semibold text-white transition-colors hover:text-gold">
            Conoce el centro →
          </Link>
        </div>
      </div>
    </footer>
  );
}
