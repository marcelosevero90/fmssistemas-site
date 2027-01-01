import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  FileText,
  Globe,
  Megaphone,
  Smartphone,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react";
import { COMPANY } from "@/lib/company";

export function Products() {
  return (
    <section
      id="produtos"
      className="border-y border-fms-border/80 bg-fms-surface py-18 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-fms-cyan">
              Produtos desenvolvidos
            </p>
            <h2 className="fms-section-title mt-2 font-display font-extrabold text-fms-navy">
              Plataformas e aplicativos criados pela FMS Sistemas.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Soluções em produção que nascem da nossa experiência prática com gestão,
            documentos fiscais, mobilidade TOTVS Datasul e automação inteligente.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-6">
          {COMPANY.products.map((product) => {
            const isCyan = product.accent === "cyan";
            const isNavy = product.accent === "navy";
            const Icon =
              product.id === "selonfs"
                ? FileText
                : product.id === "colectorquali"
                  ? Smartphone
                  : product.id === "hiperfome"
                    ? UtensilsCrossed
                    : product.id === "clinicavende"
                      ? Stethoscope
                      : product.id === "impulsovendas"
                        ? Megaphone
                        : Bot;

            const iconWrapClass = isCyan
              ? "bg-fms-cyan/12 text-fms-cyan ring-1 ring-fms-cyan/25"
              : isNavy
                ? "bg-fms-blue/12 text-fms-blue ring-1 ring-fms-blue/25"
                : "bg-fms-navy text-fms-cyan-bright ring-1 ring-fms-navy/10";

            const badgeClass = isCyan
              ? "bg-fms-cyan/10 text-fms-blue"
              : isNavy
                ? "bg-fms-blue/10 text-fms-navy"
                : "bg-fms-navy/8 text-fms-navy";

            const checkWrapClass = isCyan
              ? "bg-fms-cyan/15 text-fms-cyan"
              : "bg-fms-blue/12 text-fms-blue";

            const btnClass = isCyan
              ? "bg-fms-blue hover:bg-fms-navy"
              : isNavy
                ? "bg-fms-cyan text-fms-navy hover:bg-fms-blue hover:text-white"
                : "bg-fms-navy hover:bg-fms-blue";

            return (
              <article
                key={product.id}
                className="@container group flex w-full flex-col justify-between rounded-3xl border border-fms-border bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-fms-cyan/50 hover:shadow-xl hover:shadow-fms-navy/8 sm:p-7 md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${iconWrapClass}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold ${badgeClass}`}
                    >
                      {product.badge}
                    </span>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-display text-2xl font-extrabold text-fms-navy">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-fms-blue">
                      {product.subtitle}
                    </p>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
                    {product.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-fms-border/80 pt-5">
                    {product.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${checkWrapClass}`}
                          aria-hidden="true"
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </span>
                        <span className="text-sm text-slate-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col gap-3 border-t border-fms-border/80 pt-5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-500">
                    <Globe className="h-3.5 w-3.5 shrink-0 text-fms-cyan" aria-hidden="true" />
                    <span className="truncate">{product.hostname}</span>
                  </span>
                  {product.external ? (
                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors ${btnClass}`}
                    >
                      <span>{product.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={product.url}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold shadow-sm transition-colors ${btnClass}`}
                    >
                      <span>{product.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
