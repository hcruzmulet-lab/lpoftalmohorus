"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, MessageCircle } from "lucide-react";
import {
  btn,
  contact,
  services,
  SELECT_SERVICE_EVENT,
  type ServiceId,
} from "./site";
import { buildWhatsAppMessage, readUtm, validateLead, whatsappUrl } from "@/lib/leads";
import { submitLead } from "@/lib/submit-lead";

type FormState = {
  name: string;
  phone: string;
  email: string;
  date: string;
  service: ServiceId | "";
};

const fieldClass =
  "h-12 w-full rounded-[10px] border border-input bg-white px-4 text-[15px] text-ink placeholder:text-ink-soft/60 transition-colors focus:border-horus focus:outline-none focus:ring-3 focus:ring-horus/20 aria-[invalid=true]:border-destructive";

function formatDate(iso: string) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("es-EC", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export function Appointment() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    date: "",
    service: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  // Guardia síncrona: el estado no se actualiza entre dos clics seguidos.
  const submitting = useRef(false);
  const [sentLink, setSentLink] = useState("");
  const doneHeading = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (sentLink) doneHeading.current?.focus();
  }, [sentLink]);

  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<ServiceId>).detail;
      setForm((f) => ({ ...f, service: id }));
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  const update = (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const dateLine = form.date ? `Fecha preferida: ${formatDate(form.date)}` : undefined;
  const message = buildWhatsAppMessage(
    { campaign: "sitio", name: form.name, phone: form.phone, email: form.email, interest: form.service },
    dateLine,
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting.current) return;
    const result = validateLead({
      campaign: "sitio",
      name: form.name,
      phone: form.phone,
      email: form.email,
      interest: form.service,
      page: window.location.pathname,
      referrer: document.referrer,
      utm: readUtm(window.location.search),
    });
    if (!result.ok) {
      setErrors(result.errors);
      const first = ["name", "phone", "email"].find((key) => result.errors[key]);
      if (first) document.getElementById(first)?.focus();
      return;
    }
    setErrors({});
    submitting.current = true;
    const link = whatsappUrl(message);
    const win = window.open(link, "_blank");
    if (win) win.opener = null;
    setSending(true);
    await submitLead(result.lead);
    setSending(false);
    // Queda bloqueado hasta que el paciente pida enviar otra solicitud.
    setSentLink(link);
  };

  const resetForm = () => {
    setSentLink("");
    setForm({ name: "", phone: "", email: "", date: "", service: "" });
    submitting.current = false;
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <section id="citas" className="scroll-mt-20 bg-horus py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-white/70">Contacto</p>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.6rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white">
            Agenda tu cita
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/85">
            Completa tus datos y envíalos por WhatsApp. Te confirmamos en menos de 24 horas.
          </p>

          {sentLink ? (
            <div className="mt-9 rounded-2xl bg-white p-6 sm:p-8" role="status">
              <CheckCircle2 className="size-10 text-horus" aria-hidden="true" />
              <p ref={doneHeading} tabIndex={-1} className="mt-4 font-display text-2xl font-bold text-ink focus:outline-none">
                Envía el mensaje en WhatsApp para confirmar
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                Si la conversación no se abrió, tócala aquí. Te respondemos en menos de 24 horas.
              </p>
              <a href={sentLink} target="_blank" rel="noopener noreferrer" className={`${btn.primary} mt-6 w-full`}>
                <MessageCircle className="size-[18px]" aria-hidden="true" />
                Abrir WhatsApp
              </a>
              <button type="button" onClick={resetForm} className="mt-4 w-full text-center text-[15px] font-semibold text-horus hover:text-horus-deep">
                Enviar otra solicitud
              </button>
            </div>
          ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-9 rounded-2xl bg-white p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="name" className="mb-2 block text-sm font-semibold text-ink">
                  Nombre completo
                </label>
                <input
                  id="name"
                  autoComplete="name"
                  placeholder="Ej. María García"
                  value={form.name}
                  onChange={update("name")}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={fieldClass}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1.5 text-sm text-destructive">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-ink">
                  Teléfono
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+593 99 999 9999"
                  value={form.phone}
                  onChange={update("phone")}
                  aria-invalid={errors.phone ? true : undefined}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className={fieldClass}
                />
                {errors.phone && (
                  <p id="phone-error" className="mt-1.5 text-sm text-destructive">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-ink">
                  Correo <span className="font-normal text-ink-soft">(opcional)</span>
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="tu@email.com"
                  value={form.email}
                  onChange={update("email")}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={fieldClass}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-sm text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="service" className="mb-2 block text-sm font-semibold text-ink">
                  Servicio
                </label>
                <select
                  id="service"
                  value={form.service}
                  onChange={update("service")}
                  className={fieldClass}
                >
                  <option value="">Selecciona un servicio</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="date" className="mb-2 block text-sm font-semibold text-ink">
                  Fecha preferida
                </label>
                <input
                  id="date"
                  type="date"
                  min={today}
                  value={form.date}
                  onChange={update("date")}
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="mt-7 rounded-xl bg-horus-mist p-4">
              <p className="text-sm font-semibold text-ink-soft">
                Así llegará tu mensaje
              </p>
              <p
                aria-live="polite"
                className="mt-1.5 whitespace-pre-line text-[15px] leading-relaxed text-ink"
              >
                {message}
              </p>
            </div>

            <button type="submit" disabled={sending} className={`${btn.primary} mt-6 h-14 w-full text-base disabled:opacity-70`}>
              <Send className="size-[18px]" aria-hidden="true" />
              {sending ? "Enviando…" : "Enviar por WhatsApp"}
            </button>
            <p className="mt-4 text-center text-sm text-ink-soft">
              Tus datos solo se usan para coordinar tu cita.
            </p>
          </form>
          )}
        </div>

        {/* Foto de la doctora con los datos de contacto */}
        <div className="relative aspect-[4/5] self-start overflow-hidden rounded-3xl bg-[#c1b9af]">
          {/* Recorte por encima de la marca de agua del estudio */}
          <Image
            src="/dra/bata-sentada-sonrisa.jpg"
            alt="Dra. Yelín Vento Rojas sonriendo, con bata blanca"
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover object-[50%_20%]"
          />
          <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 p-5 backdrop-blur sm:inset-x-4 sm:bottom-4">
            <ul className="grid gap-4 text-[15px] text-ink sm:grid-cols-2">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-horus" aria-hidden="true" />
                <span>
                  {contact.addressLine}
                  <br />
                  <span className="text-ink-soft">{contact.city}</span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-horus" aria-hidden="true" />
                <span>
                  {contact.hours[0]}
                  <br />
                  <span className="text-ink-soft">{contact.hours[1]}</span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-5 shrink-0 text-horus" aria-hidden="true" />
                <a href={contact.phoneHref} className="hover:text-horus">
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-5 shrink-0 text-horus" aria-hidden="true" />
                <a href={`mailto:${contact.email}`} className="break-all hover:text-horus">
                  {contact.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 border-t border-line pt-3 text-sm font-semibold text-ink">
              Emergencias oculares 24/7 ·{" "}
              <a href={contact.phoneHref} className="text-horus hover:text-horus-deep">
                Llamar ahora
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Mapa */}
      <div className="mx-auto mt-10 max-w-7xl px-4 md:px-6">
        <div className="relative h-[320px] overflow-hidden rounded-2xl bg-white">
          <iframe
            title="Ubicación de OFTALMO HORUS Center en Quito"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7975!2d-78.4678!3d-0.1807!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwMTAnNTAuNSJTIDc4wrAyOCcwNC4xIlc!5e0!3m2!1ses!2sec!4v1234567890"
            className="absolute inset-0 size-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
