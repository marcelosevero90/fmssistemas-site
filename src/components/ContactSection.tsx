"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/lib/company";

type DeliveryChannel = "wa-1" | "wa-2" | "email";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [subject, setSubject] = useState<string>(COMPANY.subjects[0]);
  const [message, setMessage] = useState("");
  const [channel, setChannel] = useState<DeliveryChannel>("wa-1");
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanMessage) {
      setFeedback("Por favor, preencha seu nome e sua mensagem antes de enviar.");
      return;
    }

    const lines = [
      `Olá, FMS Sistemas! Meu nome é ${cleanName}.`,
      companyName.trim() ? `Empresa: ${companyName.trim()}` : null,
      `Assunto: ${subject}`,
      "",
      cleanMessage,
    ].filter((line): line is string => line !== null);

    const formatted = lines.join("\n");

    if (channel === "email") {
      const mailto = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
        `[Site FMS Sistemas] ${subject} — ${cleanName}`
      )}&body=${encodeURIComponent(formatted)}`;
      window.location.href = mailto;
      setFeedback("Abrindo seu cliente de e-mail com a mensagem preenchida.");
      return;
    }

    const target =
      COMPANY.whatsapps.find((w) => w.id === channel) ?? COMPANY.whatsapps[0];
    const url = buildWhatsAppUrl(target.phone, formatted);
    window.open(url, "_blank", "noopener,noreferrer");
    setFeedback(`Abrindo conversa no WhatsApp ${target.display}.`);
  };

  return (
    <section
      id="contato"
      className="border-t border-fms-border/80 bg-fms-surface py-18 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-fms-cyan">
            Contato
          </p>
          <h2 className="fms-section-title mt-2 font-display font-extrabold text-fms-navy">
            Vamos conversar sobre o próximo passo da sua operação.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Fale diretamente com a nossa equipe por WhatsApp ou e-mail. Respondemos com
            agilidade para projetos TOTVS Datasul, soluções em IA ou dúvidas sobre nossos
            produtos.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Canais diretos */}
          <div className="space-y-4 lg:col-span-5">
            {/* E-mail */}
            <div className="rounded-2xl border border-fms-border bg-white p-6 shadow-xs">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-fms-navy text-fms-cyan-bright">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    E-mail
                  </p>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="mt-1 block break-all font-display text-base font-bold text-fms-navy hover:text-fms-blue sm:text-lg"
                  >
                    {COMPANY.email}
                  </a>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-fms-surface px-3 py-1.5 text-xs font-semibold text-fms-navy transition-colors hover:bg-fms-border/60"
                    >
                      <Mail className="h-3.5 w-3.5 text-fms-blue" aria-hidden="true" />
                      Enviar e-mail
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-fms-border bg-white px-3 py-1.5 text-xs font-semibold text-fms-navy transition-colors hover:bg-fms-surface"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                          <span>Copiado!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                    <span className="sr-only" aria-live="polite">
                      {copied ? "E-mail copiado para a área de transferência." : ""}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApps */}
            {COMPANY.whatsapps.map((wa) => {
              const waUrl = buildWhatsAppUrl(
                wa.phone,
                "Olá! Vim pelo site da FMS Sistemas e gostaria de conversar."
              );
              return (
                <div
                  key={wa.id}
                  className="rounded-2xl border border-fms-border bg-white p-6 shadow-xs transition-colors hover:border-fms-cyan/50"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600/10 text-emerald-700">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {wa.label}
                      </p>
                      <p className="mt-1 font-display text-lg font-bold text-fms-navy">
                        {wa.display}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">{wa.note}</p>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700 sm:text-sm"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Iniciar conversa</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Formulário rápido */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-fms-border bg-white p-6 shadow-sm sm:p-8"
              noValidate
            >
              <h3 className="font-display text-xl font-extrabold text-fms-navy">
                Envie sua mensagem rapidamente
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Preencha os dados abaixo e encaminhamos sua mensagem pronta direto pelo
                canal que você preferir.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-fms-navy"
                  >
                    Seu nome <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex.: Carlos Silva"
                    className="mt-1.5 w-full rounded-xl border border-fms-border bg-fms-surface/40 px-4 py-2.5 text-sm text-fms-navy placeholder:text-slate-400 transition-colors focus:border-fms-cyan focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-sm font-semibold text-fms-navy"
                  >
                    Empresa <span className="font-normal text-slate-500">(opcional)</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Ex.: Indústria Horizonte"
                    className="mt-1.5 w-full rounded-xl border border-fms-border bg-fms-surface/40 px-4 py-2.5 text-sm text-fms-navy placeholder:text-slate-400 transition-colors focus:border-fms-cyan focus:bg-white"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-semibold text-fms-navy"
                >
                  Assunto
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-fms-border bg-fms-surface/40 px-4 py-2.5 text-sm text-fms-navy transition-colors focus:border-fms-cyan focus:bg-white"
                >
                  {COMPANY.subjects.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-fms-navy"
                >
                  Como podemos ajudar? <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Conte brevemente sobre sua necessidade, projeto ou dúvida..."
                  className="mt-1.5 w-full rounded-xl border border-fms-border bg-fms-surface/40 px-4 py-2.5 text-sm text-fms-navy placeholder:text-slate-400 transition-colors focus:border-fms-cyan focus:bg-white"
                />
              </div>

              <fieldset className="mt-5">
                <legend className="text-sm font-semibold text-fms-navy">
                  Canal preferido para envio
                </legend>
                <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {[
                    { id: "wa-1" as const, label: "WhatsApp 1", sub: "(49) 9 8859-5456" },
                    { id: "wa-2" as const, label: "WhatsApp 2", sub: "(49) 9 9838-8190" },
                    { id: "email" as const, label: "E-mail", sub: "Abrir cliente de e-mail" },
                  ].map((opt) => {
                    const active = channel === opt.id;
                    return (
                      <label
                        key={opt.id}
                        className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                          active
                            ? "border-fms-cyan bg-fms-cyan/10 text-fms-navy"
                            : "border-fms-border bg-white text-slate-700 hover:bg-fms-surface"
                        }`}
                      >
                        <input
                          type="radio"
                          name="channel"
                          value={opt.id}
                          checked={active}
                          onChange={() => setChannel(opt.id)}
                          className="sr-only"
                        />
                        <span className="block font-semibold">{opt.label}</span>
                        <span className="block text-xs text-slate-600">{opt.sub}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {feedback && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-4 rounded-xl bg-fms-surface px-4 py-2.5 text-sm font-medium text-fms-navy ring-1 ring-fms-border"
                >
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-fms-navy px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-fms-blue sm:text-base"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Enviar mensagem</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
