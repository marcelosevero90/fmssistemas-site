import { ArrowUpRight, Bot, Check, FileText, Globe } from "lucide-react";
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
              Plataformas próprias criadas e mantidas pela FMS Sistemas.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Soluções em produção que nascem da nossa experiência prática com gestão,
            documentos fiscais e automação inteligente.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {COMPANY.products.map((product) => {
            const isCyan = product.accent === "cyan";
            const Icon = product.id === "selonfs" ? FileText : Bot;

            return (
              <article
                key={product.id}
                className="@container group flex flex-col justify-between rounded-3xl border border-fms-border bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-fms-cyan/50 hover:shadow-xl hover:shadow-fms-navy/8 sm:p-9"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl ${
                        isCyan
                          ? "bg-fms-cyan/12 text-fms-cyan ring-1 ring-fms-cyan/25"
                          : "bg-fms-navy text-fms-cyan-bright ring-1 ring-fms-navy/10"
                      }`}
                    >
                      <Icon className="h-6.5 w-6.5" aria-hidden="true" />
                    </span>
                    <span
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                        isCyan
                          ? "bg-fms-cyan/10 text-fms-blue"
                          : "bg-fms-navy/8 text-fms-navy"
                      }`}
                    >
                      {product.badge}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-display text-2xl font-extrabold text-fms-navy sm:text-[1.75rem]">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-fms-blue sm:text-base">
                      {product.subtitle}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {product.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-fms-border/80 pt-6">
                    {product.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isCyan
                              ? "bg-fms-cyan/15 text-fms-cyan"
                              : "bg-fms-blue/12 text-fms-blue"
                          }`}
                          aria-hidden="true"
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </span>
                        <span className="text-sm text-slate-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-fms-border/80 pt-6 @md:flex-row @md:items-center @md:justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-500">
                    <Globe className="h-3.5 w-3.5 text-fms-cyan" aria-hidden="true" />
                    {product.hostname}
                  </span>
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors ${
                      isCyan
                        ? "bg-fms-blue hover:bg-fms-navy"
                        : "bg-fms-navy hover:bg-fms-blue"
                    }`}
                  >
                    <span>{product.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
