import {
  BrainCircuit,
  CheckCircle2,
  Code2,
  Compass,
  Database,
  Globe,
  Headset,
  Laptop,
  MessageCircle,
  PlugZap,
} from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/lib/company";

const primarySpecialties = [
  {
    id: "datasul",
    icon: Database,
    eyebrow: "Mais de 17 anos de experiência",
    title: "Especialista em TOTVS Datasul",
    description:
      "Atuação profunda em todo o ciclo de vida do ERP: desde customizações seguras em Progress/OpenEdge ABL até arquiteturas modernas web integradas via PASOE e PO-UI.",
    items: [
      "Customizações e evoluções em Progress / OpenEdge ABL",
      "Integração segura com BOs e APIs padrão TOTVS Datasul",
      "Serviços REST, PASOE e conectores com sistemas externos",
      "Interfaces web modernas em Angular + PO-UI",
      "Análise de desempenho, tuning de queries e sustentação",
    ],
    accentClass: "border-fms-blue/20 bg-white",
    iconBgClass: "bg-fms-navy text-fms-cyan-bright",
    badgeClass: "bg-fms-blue/10 text-fms-blue",
  },
  {
    id: "ia",
    icon: BrainCircuit,
    eyebrow: "Automação inteligente e segura",
    title: "Especialista em Inteligência Artificial",
    description:
      "Projetamos e implantamos soluções de IA voltadas ao resultado real da operação: agentes autônomos conectados ao ERP, automação de rotinas repetitivas e governança humana.",
    items: [
      "Agentes autônomos conectados ao ERP, filas e servidores",
      "Automação de rotinas operacionais, fiscais e de suporte",
      "Processamento inteligente de documentos, notas e e-mails",
      "Integração de LLMs com dados e regras internas da empresa",
      "Aprovação humana obrigatória em operações sensíveis",
    ],
    accentClass: "border-fms-cyan/30 bg-gradient-to-br from-fms-navy to-fms-navy-dark text-white",
    iconBgClass: "bg-fms-cyan/20 text-fms-cyan-bright ring-1 ring-fms-cyan-bright/30",
    badgeClass: "bg-fms-cyan/20 text-fms-cyan-bright",
    dark: true,
  },
];

const capabilities = [
  {
    icon: Globe,
    title: "Criação de Sites Personalizados",
    description:
      "Sites institucionais e landing pages modernos, rápidos, responsivos e otimizados para o Google e conversão no WhatsApp.",
    whatsappMessage:
      "Olá! Tenho interesse em Criação de Sites Personalizados pela FMS Sistemas.",
  },
  {
    icon: Laptop,
    title: "Sistemas Personalizados para o Negócio",
    description:
      "Desenvolvimento de sistemas web, desktop e mobile sob medida para a rotina real da sua empresa, sem engessar processos.",
    whatsappMessage:
      "Olá! Gostaria de conversar sobre a criação de um sistema personalizado para o meu negócio.",
  },
  {
    icon: Headset,
    title: "Suporte a Sistemas Sob Demanda",
    description:
      "Manutenção evolutiva, correções rápidas, novas funcionalidades e acompanhamento técnico direto com quem desenvolve.",
    whatsappMessage:
      "Olá! Preciso de suporte a sistemas sob demanda com a FMS Sistemas.",
  },
  {
    icon: PlugZap,
    title: "Integrações Corporativas",
    description:
      "Comunicação confiável entre TOTVS Datasul, bancos de dados, APIs fiscais, WhatsApp, mensageria e sistemas legados.",
  },
  {
    icon: Code2,
    title: "Desenvolvimento Web & SaaS",
    description:
      "Aplicações web rápidas, escaláveis e prontas para produção — do portal interno à plataforma SaaS completa.",
  },
  {
    icon: Compass,
    title: "Consultoria & Arquitetura",
    description:
      "Diagnóstico técnico, desenho de solução, revisão de código e acompanhamento próximo da ideia ao deploy.",
  },
];

export function Specialties() {
  return (
    <section id="especialidades" className="py-18 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-fms-cyan">
            Especialidades
          </p>
          <h2 className="fms-section-title mt-2 font-display font-extrabold text-fms-navy">
            Experiência sólida em ERP aliada à vanguarda da Inteligência Artificial.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Atuamos onde tecnologia de missão crítica encontra produtividade real —
            mantendo o que é essencial estável e acelerando o que pode ser automatizado.
          </p>
        </div>

        {/* Dois pilares principais */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {primarySpecialties.map((spec) => {
            const Icon = spec.icon;
            return (
              <article
                key={spec.id}
                className={`@container rounded-3xl border p-7 shadow-sm transition-shadow hover:shadow-lg sm:p-9 ${spec.accentClass}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span
                    className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl ${spec.iconBgClass}`}
                  >
                    <Icon className="h-6.5 w-6.5" aria-hidden="true" />
                  </span>
                  <span
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold ${spec.badgeClass}`}
                  >
                    {spec.eyebrow}
                  </span>
                </div>

                <h3
                  className={`mt-6 font-display text-2xl font-extrabold tracking-tight ${
                    spec.dark ? "text-white" : "text-fms-navy"
                  }`}
                >
                  {spec.title}
                </h3>
                <p
                  className={`mt-3 text-base leading-relaxed ${
                    spec.dark ? "text-slate-200" : "text-slate-600"
                  }`}
                >
                  {spec.description}
                </p>

                <ul className="mt-6 space-y-3 border-t pt-6 border-current/10">
                  {spec.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        className={`mt-0.5 h-5 w-5 shrink-0 ${
                          spec.dark ? "text-fms-cyan-bright" : "text-fms-cyan"
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`text-sm leading-relaxed sm:text-[15px] ${
                          spec.dark ? "text-slate-100" : "text-slate-700"
                        }`}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Integrações realizadas no TOTVS Datasul */}
        <div className="mt-8 rounded-3xl border border-fms-border border-l-4 border-l-fms-blue bg-fms-surface p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-wider text-fms-cyan">
                Integrações em produção
              </p>
              <h3 className="mt-1 font-display text-xl font-extrabold text-fms-navy">
                Integrações realizadas no TOTVS Datasul com diversos sistemas
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Experiência comprovada conectando o ERP TOTVS Datasul a marketplaces,
                CRMs, logística, e-commerce, compras, bancos e meios de pagamento.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 lg:max-w-xl lg:justify-end">
              {COMPANY.datasulIntegrations.map((platform) => (
                <span
                  key={platform}
                  className="inline-flex items-center rounded-full border border-fms-blue/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-fms-navy shadow-xs"
                >
                  {platform}
                </span>
              ))}
              <span className="inline-flex items-center rounded-full border border-fms-cyan/40 bg-fms-cyan/12 px-3.5 py-1.5 text-xs font-semibold text-fms-blue">
                + diversas outras integrações
              </span>
            </div>
          </div>
        </div>

        {/* Capacidades e serviços sob medida */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            const waUrl = cap.whatsappMessage
              ? buildWhatsAppUrl(COMPANY.whatsapps[0].phone, cap.whatsappMessage)
              : null;

            return (
              <div
                key={cap.title}
                className="flex flex-col justify-between rounded-2xl border border-fms-border bg-fms-surface/70 p-6 transition-colors hover:border-fms-cyan/40 hover:bg-fms-surface"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-fms-blue shadow-xs ring-1 ring-fms-border">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-fms-navy">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {cap.description}
                  </p>
                </div>

                {waUrl && (
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-fms-border/80 pt-4">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Solicitar no WhatsApp</span>
                    </a>
                    <a
                      href="#contato"
                      className="inline-flex items-center rounded-xl border border-fms-border bg-white px-3 py-2 text-xs font-semibold text-fms-navy transition-colors hover:border-fms-cyan/50 hover:text-fms-blue"
                    >
                      Usar formulário
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
