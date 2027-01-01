import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Cpu,
  Database,
  FileText,
  Layers,
  Megaphone,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react";
import { COMPANY } from "@/lib/company";

export function Hero() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden fms-hero-glow border-b border-fms-border/70"
    >
      <div
        className="pointer-events-none absolute inset-0 fms-grid-bg opacity-65"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 md:py-22 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-26">
        {/* Coluna Esquerda */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-fms-cyan/30 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-fms-navy shadow-xs backdrop-blur-sm sm:text-sm">
            <span
              className="fms-pulse-dot h-2 w-2 rounded-full bg-fms-cyan"
              aria-hidden="true"
            />
            <span>17+ anos em TOTVS Datasul • Especialista em IA</span>
          </div>

          <h1 className="fms-hero-title mt-6 font-display font-extrabold text-fms-navy">
            Software sob medida para{" "}
            <span className="bg-gradient-to-r from-fms-navy via-fms-blue to-fms-cyan bg-clip-text text-transparent">
              TOTVS Datasul
            </span>{" "}
            e{" "}
            <span className="bg-gradient-to-r from-fms-blue to-fms-cyan bg-clip-text text-transparent">
              Inteligência Artificial.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            A <strong className="font-semibold text-fms-navy">FMS Sistemas</strong>{" "}
            combina mais de 17 anos de experiência prática no ecossistema TOTVS Datasul
            com engenharia moderna de software e agentes de IA para automatizar operações
            críticas, integrar sistemas e criar produtos SaaS de alta confiabilidade.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contato"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-fms-navy px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-fms-navy/15 transition-colors hover:bg-fms-blue sm:text-base"
            >
              <span>Falar com especialista</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#produtos"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-fms-border bg-white px-6 py-3.5 text-sm font-semibold text-fms-navy shadow-xs transition-colors hover:border-fms-cyan/50 hover:bg-fms-surface sm:text-base"
            >
              <span>Conhecer produtos</span>
            </a>
          </div>

          {/* Strip de autoridade */}
          <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-fms-border/90 pt-8 sm:grid-cols-3 sm:gap-6">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                TOTVS Datasul
              </dt>
              <dd className="mt-1 font-display text-2xl font-extrabold text-fms-navy">
                +17 anos
              </dd>
              <p className="mt-0.5 text-xs text-slate-600">
                Progress ABL, BOs, PASOE e PO-UI
              </p>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                IA Aplicada
              </dt>
              <dd className="mt-1 font-display text-2xl font-extrabold text-fms-blue">
                Agentes 24/7
              </dd>
              <p className="mt-0.5 text-xs text-slate-600">
                Automação real com governança
              </p>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Produtos Próprios
              </dt>
              <dd className="mt-1 font-display text-2xl font-extrabold text-fms-cyan">
                6 produtos
              </dd>
              <p className="mt-0.5 text-xs text-slate-600">
                Selo NFS, OrqBots, ColectorQuali, Hiper Fome, ClínicaVende e ImpulsoVendas
              </p>
            </div>
          </dl>
        </div>

        {/* Coluna Direita — Painel Ecossistema Orbital FMS */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-fms-cyan/25 bg-fms-navy p-6 text-white shadow-2xl shadow-fms-navy/25 sm:p-7">
            {/* Órbitas decorativas inspiradas no globo da logo */}
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full border border-fms-cyan-bright/20 fms-orbit-slow"
              aria-hidden="true"
            >
              <span className="absolute top-6 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-fms-cyan-bright/80" />
            </div>
            <div
              className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full border border-fms-blue/40 fms-orbit-reverse"
              aria-hidden="true"
            >
              <span className="absolute right-8 bottom-8 h-2 w-2 rounded-full bg-fms-cyan/70" />
            </div>
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,195,230,0.18),transparent_55%)]"
              aria-hidden="true"
            />

            <div className="relative">
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-fms-cyan/20 text-fms-cyan-bright ring-1 ring-fms-cyan-bright/30">
                    <Layers className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-fms-cyan-bright">
                      Ecossistema FMS
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Engenharia conectada de ponta a ponta
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" aria-hidden="true" />
                  Ativo
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                {/* Camada 1: TOTVS Datasul */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fms-blue/35 text-fms-cyan-bright">
                        <Database className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-white">TOTVS Datasul</p>
                        <p className="mt-0.5 font-mono text-[11px] text-sky-200/90">
                          Progress / OpenEdge ABL • BOs • PASOE • PO-UI
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 whitespace-nowrap rounded-md bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-200">
                      17+ anos
                    </span>
                  </div>
                </div>

                {/* Camada 2: Inteligência Artificial */}
                <div className="rounded-2xl border border-fms-cyan-bright/25 bg-fms-cyan/10 p-4 backdrop-blur-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fms-cyan/25 text-fms-cyan-bright">
                        <Sparkles className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-white">
                          Inteligência Artificial
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-cyan-100/90">
                          Agentes Autônomos • LLMs • Orquestração 24/7
                        </p>
                      </div>
                    </div>
                    <Cpu className="h-4 w-4 shrink-0 text-fms-cyan-bright" aria-hidden="true" />
                  </div>
                </div>

                {/* Camada 3: Produtos Próprios */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Produtos Próprios
                    </p>
                    <ShieldCheck className="h-4 w-4 text-fms-cyan-bright" aria-hidden="true" />
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {COMPANY.products.map((product) => {
                      const content = (
                        <>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              {product.id === "selonfs" && (
                                <FileText
                                  className="h-3.5 w-3.5 shrink-0 text-fms-cyan-bright"
                                  aria-hidden="true"
                                />
                              )}
                              {product.id === "orqbots" && (
                                <Bot
                                  className="h-3.5 w-3.5 shrink-0 text-fms-cyan-bright"
                                  aria-hidden="true"
                                />
                              )}
                              {product.id === "colectorquali" && (
                                <Smartphone
                                  className="h-3.5 w-3.5 shrink-0 text-fms-cyan-bright"
                                  aria-hidden="true"
                                />
                              )}
                              {product.id === "hiperfome" && (
                                <UtensilsCrossed
                                  className="h-3.5 w-3.5 shrink-0 text-fms-cyan-bright"
                                  aria-hidden="true"
                                />
                              )}
                              {product.id === "clinicavende" && (
                                <Stethoscope
                                  className="h-3.5 w-3.5 shrink-0 text-fms-cyan-bright"
                                  aria-hidden="true"
                                />
                              )}
                              {product.id === "impulsovendas" && (
                                <Megaphone
                                  className="h-3.5 w-3.5 shrink-0 text-fms-cyan-bright"
                                  aria-hidden="true"
                                />
                              )}
                              <p className="text-sm font-bold text-white">
                                {product.name}
                              </p>
                            </div>
                            <p className="font-mono text-[11px] text-sky-200/85">
                              {product.hostname}
                            </p>
                          </div>
                          {product.external ? (
                            <ArrowUpRight
                              className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fms-cyan-bright"
                              aria-hidden="true"
                            />
                          ) : (
                            <ArrowRight
                              className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-fms-cyan-bright"
                              aria-hidden="true"
                            />
                          )}
                        </>
                      );

                      const cardClass =
                        "group flex items-center justify-between gap-2 rounded-xl border border-white/12 bg-fms-navy-dark/70 px-3.5 py-2 transition-colors hover:border-fms-cyan-bright/60 hover:bg-fms-blue/30";

                      return product.external ? (
                        <a
                          key={product.id}
                          href={product.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cardClass}
                        >
                          {content}
                        </a>
                      ) : (
                        <Link key={product.id} href={product.url} className={cardClass}>
                          {content}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
