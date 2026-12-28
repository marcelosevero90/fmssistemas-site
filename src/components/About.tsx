import Image from "next/image";
import { Award, Cpu, Layers3, Users } from "lucide-react";

const pillars = [
  {
    icon: Award,
    title: "Experiência real em produção",
    description:
      "Mais de 17 anos atuando diretamente em ambientes TOTVS Datasul, lidando com processos críticos de indústria, serviços e fiscal.",
  },
  {
    icon: Cpu,
    title: "Engenharia + IA na prática",
    description:
      "Não tratamos IA como moda: aplicamos agentes, automações e modelos modernos onde existe ganho mensurável e segurança operacional.",
  },
  {
    icon: Layers3,
    title: "Produtos SaaS validados",
    description:
      "Além de projetos sob medida, desenvolvemos e operamos plataformas próprias — Selo NFS e OrqBots — com padrão de qualidade de mercado.",
  },
  {
    icon: Users,
    title: "Atendimento direto com especialistas",
    description:
      "Você conversa diretamente com quem entende do negócio e escreve a solução, reduzindo ruído e acelerando entregas.",
  },
];

export function About() {
  return (
    <section id="sobre" className="border-t border-fms-border/80 bg-fms-surface py-18 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-fms-border bg-white p-8 shadow-lg shadow-fms-navy/6">
            <div
              className="pointer-events-none absolute -right-12 -bottom-12 h-44 w-44 rounded-full bg-fms-cyan/10"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-[360px] overflow-hidden rounded-2xl border-2 border-fms-blue bg-white p-2.5 shadow-md">
              <Image
                src="/images/logo-fms-square.jpg"
                alt="Logo oficial FMS Sistemas"
                width={1024}
                height={1024}
                loading="lazy"
                className="aspect-square w-full rounded-xl object-contain"
              />
            </div>
            <div className="relative mt-6 grid grid-cols-2 gap-3 border-t border-fms-border pt-5 text-center">
              <div className="rounded-xl bg-fms-surface px-3 py-3">
                <p className="font-display text-2xl font-extrabold text-fms-navy">
                  17+
                </p>
                <p className="text-xs font-medium text-slate-600">
                  anos em Datasul
                </p>
              </div>
              <div className="rounded-xl bg-fms-surface px-3 py-3">
                <p className="font-display text-2xl font-extrabold text-fms-cyan">
                  100%
                </p>
                <p className="text-xs font-medium text-slate-600">
                  foco em resultado
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-sm font-semibold uppercase tracking-wider text-fms-cyan">
            Sobre a FMS Sistemas
          </p>
          <h2 className="fms-section-title mt-2 font-display font-extrabold text-fms-navy">
            Tradição técnica para sustentar o presente e visão de futuro com IA.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Nascida da experiência prática em engenharia de software e ERP, a FMS Sistemas
            apoia empresas que precisam evoluir seus sistemas com segurança, velocidade e
            previsibilidade — seja estendendo o TOTVS Datasul, criando novas plataformas
            web ou colocando agentes de Inteligência Artificial para operar ao lado da
            equipe.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-fms-border bg-fms-surface/55 p-5"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-fms-blue shadow-xs ring-1 ring-fms-border">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3.5 font-display text-base font-bold text-fms-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
