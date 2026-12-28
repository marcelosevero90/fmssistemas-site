"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/lib/company";

export function WhatsAppFloating() {
  const popoverRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = popoverRef.current;
    if (!el) return;
    const onToggle = (e: Event) => {
      const toggleEvent = e as ToggleEvent;
      setOpen(toggleEvent.newState === "open");
    };
    el.addEventListener("toggle", onToggle);
    return () => el.removeEventListener("toggle", onToggle);
  }, []);

  return (
    <div className="fixed right-5 bottom-5 z-50">
      <div
        ref={popoverRef}
        id="wa-floating-menu"
        className="wa-floating-popover"
        {...({ popover: "auto" } as React.HTMLAttributes<HTMLDivElement>)}
      >
        <div className="bg-fms-navy px-4 py-3 text-white">
          <p className="text-sm font-bold">Falar com a FMS Sistemas</p>
          <p className="text-xs text-sky-200">Escolha um número no WhatsApp</p>
        </div>
        <div className="divide-y divide-fms-border/70 p-2">
          {COMPANY.whatsapps.map((wa) => (
            <a
              key={wa.id}
              href={buildWhatsAppUrl(
                wa.phone,
                "Olá! Vim pelo site da FMS Sistemas e gostaria de atendimento."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-fms-surface"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600/12 text-emerald-700">
                <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-fms-navy">{wa.display}</p>
                <p className="truncate text-xs text-slate-600">{wa.note}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      <button
        type="button"
        aria-label="Abrir opções de WhatsApp da FMS Sistemas"
        aria-expanded={open}
        aria-controls="wa-floating-menu"
        className="wa-floating-trigger inline-flex h-14 items-center gap-2.5 rounded-full bg-emerald-600 px-5 text-sm font-semibold text-white shadow-xl shadow-emerald-900/25 transition-colors hover:bg-emerald-700"
        {...({
          popovertarget: "wa-floating-menu",
          popovertargetaction: "toggle",
        } as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
