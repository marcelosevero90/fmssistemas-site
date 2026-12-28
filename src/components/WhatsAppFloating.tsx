import { MessageCircle } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/lib/company";

export function WhatsAppFloating() {
  const wa = COMPANY.whatsapps[0];
  const href = buildWhatsAppUrl(
    wa.phone,
    "Olá! Vim pelo site da FMS Sistemas e gostaria de atendimento."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Falar no WhatsApp da FMS Sistemas: ${wa.display}`}
      className="fixed right-5 bottom-5 z-50 inline-flex h-14 items-center gap-2.5 rounded-full bg-emerald-600 px-5 text-sm font-semibold text-white shadow-xl shadow-emerald-900/25 transition-colors hover:bg-emerald-700"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
