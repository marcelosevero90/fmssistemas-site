import { ArrowUpRight } from "lucide-react";
import { COMPANY, type ClientInfo } from "@/lib/company";

function getLogoBoxClass(bg: ClientInfo["logoBg"]): string {
  switch (bg) {
    case "henn":
      return "bg-[#A50D2F] border-[#8A0A26]";
    case "navy":
      return "bg-fms-navy border-fms-navy";
    default:
      return "bg-white border-fms-border/90";
  }
}

export function Clients() {
  return (
    <section id="clientes" className="bg-white py-18 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-fms-cyan">
            Clientes atendidos
          </p>
          <h2 className="fms-section-title mt-2 font-display font-extrabold text-fms-navy">
            Empresas que confiam no trabalho da FMS Sistemas.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Indústrias, comércios e prestadores de serviço que contam com nossa
            experiência em tecnologia, ERP e automação.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-6">
          {COMPANY.clients.map((client) => (
            <article
              key={client.id}
              className="group flex w-full flex-col rounded-3xl border border-fms-border bg-fms-surface/45 p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-fms-cyan/50 hover:bg-white hover:shadow-lg hover:shadow-fms-navy/8 sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <div
                className={`flex h-28 w-full items-center justify-center overflow-hidden rounded-2xl border p-4 ${getLogoBoxClass(
                  client.logoBg
                )}`}
              >
                <img
                  src={client.logo}
                  alt={`Logo ${client.name}`}
                  loading="lazy"
                  className="max-h-20 max-w-full object-contain"
                />
              </div>

              <div className="mt-4 flex flex-1 flex-col justify-between gap-3 px-1">
                <div>
                  <h3 className="font-display text-lg font-bold text-fms-navy">
                    {client.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600">{client.segment}</p>
                </div>

                {client.url ? (
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-fms-blue transition-colors hover:text-fms-cyan"
                  >
                    <span>Acessar site</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ) : client.detail ? (
                  <p className="font-mono text-xs text-slate-500">
                    {client.detail}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
