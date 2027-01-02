import Image from "next/image";
import { Award, Cpu, Layers3, MapPin, Users } from "lucide-react";
import { COMPANY } from "@/lib/company";

const pillars = [
  {
    icon: Award,
    title: "Experiência real em produção",
    description:
      "Profissionais com mais de 17 anos atuando diretamente em ambientes TOTVS Datasul, lidando com processos críticos de indústria, serviços e fiscal.",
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
      "Além de projetos sob medida, desenvolvemos e operamos 6 produtos próprios — Selo NFS, OrqBots, ColectorQuali, Hiper Fome, ClínicaVende e ImpulsoVendas.",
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
                  anos de experiência
                </p>
              </div>
              <div className="rounded-xl bg-fms-surface px-3 py-3">
                <p className="font-display text-2xl font-extrabold text-fms-cyan">
                  {COMPANY.foundedYear}
                </p>
                <p className="text-xs font-medium text-slate-600">
                  fundação oficial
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
            A <strong className="font-semibold text-fms-navy">{COMPANY.legalName}</strong>,
            conhecida comercialmente como{" "}
            <strong className="font-semibold text-fms-navy">{COMPANY.name}</strong>, foi
            fundada oficialmente em{" "}
            <strong className="font-semibold text-fms-navy">{COMPANY.foundedYear}</strong>{" "}
            em <strong className="font-semibold text-fms-navy">{COMPANY.foundedCity}</strong>,
            reunindo profissionais com mais de{" "}
            <strong className="font-semibold text-fms-navy">17 anos de experiência</strong>{" "}
            prática em engenharia de software e no ecossistema TOTVS Datasul.
          </p>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            Desde <strong className="font-semibold text-fms-navy">{COMPANY.headquartersSince}</strong>,
            a empresa está sediada em{" "}
            <strong className="font-semibold text-fms-navy">{COMPANY.headquarters}</strong>{" "}
            para expandir seus horizontes e atender clientes em todo o Brasil com
            segurança, velocidade e proximidade — seja estendendo o ERP, criando sites e
            sistemas personalizados ou aplicando Inteligência Artificial no dia a dia.
          </p>

          <div className="mt-4 inline-flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-xl border border-fms-border bg-white px-4 py-2.5 text-xs font-medium text-slate-700 shadow-xs">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-fms-cyan" aria-hidden="true" />
              Fundada em {COMPANY.foundedCity} ({COMPANY.foundedYear}) • Sede em{" "}
              {COMPANY.headquarters} (desde {COMPANY.headquartersSince})
            </span>
            <span className="font-mono text-fms-navy">CNPJ: {COMPANY.cnpj}</span>
          </div>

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
