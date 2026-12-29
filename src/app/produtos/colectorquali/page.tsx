import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRightLeft,
  Boxes,
  CheckCircle2,
  ClipboardList,
  Database,
  Factory,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  WifiOff,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloating } from "@/components/WhatsAppFloating";
import {
  ColectorHeroMockup,
  ColectorInventoryGrid,
  ColectorOfflineShowcase,
  type ColectorScreen,
} from "@/components/ColectorQualiGallery";
import { COMPANY, buildWhatsAppUrl } from "@/lib/company";

export const metadata: Metadata = {
  title: "ColectorQuali — App Mobile Offline-First para TOTVS Datasul",
  description:
    "Aplicativo móvel integrado nativamente às Business Objects do TOTVS Datasul 12 via PASOE. Inventário físico (CE0701/CE0712), transferências (CE0206), requisições (CD1409) e reportes de produção (SFC/PCP).",
  openGraph: {
    title: "ColectorQuali — App Mobile Offline-First para TOTVS Datasul",
    description:
      "Mobilidade industrial offline-first integrada diretamente ao PASOE / TOTVS Datasul. Veja telas reais, recursos e arquitetura.",
    url: `${COMPANY.domain}/produtos/colectorquali`,
    images: ["/images/products/colectorquali/menu-principal.png"],
  },
};

const ALL_SCREENS: ColectorScreen[] = [
  {
    id: "menu-principal",
    src: "/images/products/colectorquali/menu-principal.png",
    alt: "Tela do menu principal do aplicativo ColectorQuali integrado ao TOTVS Datasul",
    step: "Visão Geral",
    title: "Menu Principal & Módulos do Sistema",
    caption:
      "Acesso rápido aos módulos de Estoque e Produção, ferramentas de Carga/Descarga em chunks, Fila de Sincronização e Histórico de Auditoria.",
  },
  {
    id: "inventarios-ativos",
    src: "/images/products/colectorquali/inventarios-ativos.png",
    alt: "Tela de seleção de inventários ativos e carga offline no ColectorQuali",
    step: "Etapa 1 • Seleção",
    title: "Inventários Ativos & Carga Offline",
    caption:
      "Lista as datas de corte liberadas no TOTVS Datasul por empresa e estabelecimento, com download rápido das fichas para coleta sem Wi-Fi.",
    highlights: [
      "Exibe datas de corte liberadas no Datasul por empresa e estabelecimento.",
      "Indica situação (Liberado/Bloqueado) e contagem ativa configurada no ERP.",
      "Download rápido das fichas por depósito para trabalho 100% desconectado.",
    ],
  },
  {
    id: "apuracao-ce0712",
    src: "/images/products/colectorquali/apuracao-ce0712.png",
    alt: "Tela de apuração CE0712 com controle de 1ª, 2ª e 3ª contagem",
    step: "Etapa 2 • Rodadas",
    title: "Apuração CE0712 (1ª, 2ª e 3ª Contagem)",
    caption:
      "Segrega automaticamente a rodada ativa e trava rodadas inativas conforme o ERP, com filtros instantâneos e leitura direta de código de barras.",
    highlights: [
      "Segrega automaticamente a rodada ativa e trava rodadas inativas no ERP.",
      "Painel de progresso em tempo real: Total, Pendentes e Conferidas.",
      "Filtros instantâneos por item, endereço, lote, agrupamento ou câmera/laser.",
    ],
  },
  {
    id: "conferencia-ficha",
    src: "/images/products/colectorquali/conferencia-ficha.png",
    alt: "Tela de conferência da ficha de inventário com digitação rápida",
    step: "Etapa 3 • Coleta",
    title: "Conferência Ágil em Campo",
    caption:
      "Entrada numérica ampla para digitação com uma mão ou leitor laser, gravando usuário conferente e data/hora da leitura automaticamente.",
    highlights: [
      "Visualização clara do Item, Depósito, Localização, Lote e Referência.",
      "Entrada numérica ampla para digitação rápida com uma mão ou leitor laser.",
      "Gravação instantânea com usuário conferente e data/hora da leitura.",
    ],
  },
  {
    id: "ficha-avulsa",
    src: "/images/products/colectorquali/ficha-avulsa.png",
    alt: "Tela de inclusão de ficha avulsa no corredor sem ficha prévia",
    step: "Etapa 4 • Avulsa",
    title: "Inclusão de Ficha Avulsa no Corredor",
    caption:
      "Cadastre itens encontrados fisicamente sem ficha prévia gerada, com pesquisa offline completa de itens, endereços e lotes.",
    highlights: [
      "Permite cadastrar itens encontrados fisicamente sem ficha prévia gerada.",
      "Pesquisa offline no catálogo completo de itens, endereços e lotes.",
      "Integração automática com a 1ª Contagem do inventário no Datasul.",
    ],
  },
  {
    id: "fila-offline",
    src: "/images/products/colectorquali/fila-offline.png",
    alt: "Tela da fila de sincronização offline aguardando transmissão ao TOTVS Datasul",
    step: "Sincronização",
    title: "Fila de Sincronização Offline",
    caption:
      "Visualize todas as apurações e fichas avulsas gravadas localmente enquanto estava sem rede e transmita pendências ao TOTVS com 1 toque.",
  },
];

const HERO_SCREEN = ALL_SCREENS[0];
const INVENTORY_SCREENS = ALL_SCREENS.slice(1, 5);
const OFFLINE_SCREEN = ALL_SCREENS[5];

const PILLARS = [
  {
    icon: WifiOff,
    title: "1. Continuidade 100% Offline-First",
    description:
      "Sem paradas por oscilação de Wi-Fi em galpões, câmaras frias ou pátios. As contagens são gravadas no banco local IndexedDB e sincronizadas automaticamente em segundo plano.",
  },
  {
    icon: Database,
    title: "2. Integração Direta ao PASOE / Datasul",
    description:
      "Comunicação REST/JSON direta com o servidor PASOE do cliente, sem middlewares terceiros, respeitando saldos, lotes, localizações e parâmetros nativos do ERP.",
  },
  {
    icon: Smartphone,
    title: "3. Flexibilidade Total de Hardware",
    description:
      "Disponível em APK Android nativo e PWA. Compatível com leitores laser dedicados (Zebra, Honeywell, Datalogic) ou câmera de celulares e tablets corporativos.",
  },
  {
    icon: ShieldCheck,
    title: "4. Governança e Segurança ERP",
    description:
      "Autenticação com usuário e senha do próprio Datasul (HTTP Basic Auth), suporte Multi-Empresa e parametrização centralizada de permissões e inventários liberados.",
  },
];

const AUDIT_ITEMS = [
  {
    title: "Bloqueio por Parâmetro",
    description:
      "Controle de inventário liberado ou bloqueado direto no ERP Datasul.",
  },
  {
    title: "Resolução de Conflitos",
    description:
      "Se houver alteração simultânea no ERP, o app exibe comparação visual App × TOTVS.",
  },
  {
    title: "Auto-Backup Local",
    description:
      "Gravação contínua em arquivo de auditoria (.jsonl) no próprio dispositivo.",
  },
  {
    title: "Exportação Contingência",
    description:
      "Extração imediata em CSV (Excel), TXT ou JSON para conferência da equipe.",
  },
];

const OFFLINE_POINTS = [
  {
    title: "Carga Rápida em Chunks",
    description:
      "Baixa milhares de itens, lotes e localizações em segundos com barra de progresso.",
  },
  {
    title: "Auto-Sync em Background",
    description:
      "Envio automático periódico das contagens sem interromper a operação no corredor.",
  },
  {
    title: "Diagnóstico Claro de Retorno",
    description:
      "Caso o ERP valide alguma regra (ex.: lote ou período), exibe o retorno exato para reenvio.",
  },
  {
    title: "Backup & Contingência",
    description:
      "Registro append-only local e compartilhamento rápido de contagens para auditoria.",
  },
];

const OTHER_MODULES = [
  {
    icon: Boxes,
    tag: "CE0206 • Estoque",
    title: "Transferência de Materiais",
    description:
      "Movimentação entre depósitos e localizações com consulta de saldo por lote em tempo real.",
  },
  {
    icon: ClipboardList,
    tag: "CD1409 • Almoxarifado",
    title: "Requisição e Devolução",
    description:
      "Separação guiada (picking), atendimento total ou parcial de requisições e retorno de sobras.",
  },
  {
    icon: Factory,
    tag: "SFC / PCP • Produção",
    title: "Reporte de Ordens (OP)",
    description:
      "Apontamento de produção acabada com baixa automática de insumos (backflush) no ERP.",
  },
];

const ROI_METRICS = [
  {
    value: "-75%",
    label: "Tempo de Inventário",
    sub: "Fim das fichas em papel e redigitação no CE0712.",
  },
  {
    value: "99,8%",
    label: "Acuracidade de Estoque",
    sub: "Leitura por código de barras com validação imediata.",
  },
  {
    value: "100%",
    label: "Operação Sem Quedas",
    sub: "Coleta contínua mesmo sem cobertura Wi-Fi.",
  },
];

const ROLLOUT_STEPS = [
  {
    step: "Etapa 1",
    title: "Alinhamento & PASOE",
    description: "Validação de estabelecimentos, regras e acesso ao PASOE.",
  },
  {
    step: "Etapa 2",
    title: "Deploy Backend ABL",
    description: "Publicação das APIs REST nativas e parâmetros no Datasul.",
  },
  {
    step: "Etapa 3",
    title: "Homologação em Campo",
    description: "Testes reais de inventário nos coletores e smartphones.",
  },
  {
    step: "Etapa 4",
    title: "Go-Live Assistido",
    description:
      "Virada em produção com acompanhamento da equipe FMS Sistemas.",
  },
];

export default function ColectorQualiPage() {
  const wa = COMPANY.whatsapps[0];
  const demoUrl = buildWhatsAppUrl(
    wa.phone,
    "Olá! Vim pela página do ColectorQuali no site da FMS Sistemas e gostaria de agendar uma demonstração no nosso ambiente TOTVS Datasul."
  );

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-fms-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Pular para o conteúdo principal
      </a>

      <Navbar />

      <main id="conteudo">
        {/* 1. Hero Executivo */}
        <section className="relative overflow-hidden bg-gradient-to-br from-fms-navy-dark via-fms-navy to-fms-blue text-white">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_85%_20%,rgba(34,195,230,0.22),transparent_70%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
            <nav
              aria-label="Navegação estrutural"
              className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-sky-200/90"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Início
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/#produtos"
                className="transition-colors hover:text-white"
              >
                Produtos
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-fms-cyan-bright">
                ColectorQuali
              </span>
            </nav>

            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-fms-cyan-bright/40 bg-fms-cyan/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-fms-cyan-bright">
                  Integração Nativa Progress / PASOE • TOTVS Datasul 12
                </span>

                <h1 className="fms-hero-title mt-5 font-display font-extrabold text-white">
                  ColectorQuali:{" "}
                  <span className="text-fms-cyan-bright">
                    Inventário Físico e Estoque
                  </span>{" "}
                  com Agilidade e Zero Papel
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                  Mobilidade industrial offline-first que conecta coletores Android
                  (Zebra, Honeywell, Datalogic) e smartphones diretamente às Business
                  Objects do TOTVS Datasul 12. Opere com fluidez total mesmo sem Wi-Fi e
                  elimine digitação manual de fichas no ERP.
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {[
                    "100% Offline-First",
                    "1ª / 2ª / 3ª Contagem",
                    "Ficha Avulsa em Campo",
                    "Multi-Empresa",
                  ].map((chip) => (
                    <span
                      key={chip}
                      className="rounded-lg border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-xs sm:text-sm"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-fms-cyan px-6 py-3.5 text-sm font-bold text-fms-navy shadow-lg transition-colors hover:bg-fms-cyan-bright sm:text-base"
                  >
                    <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                    <span>Agendar demonstração no WhatsApp</span>
                  </a>
                  <a
                    href="#telas-inventario"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/8 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15 sm:text-base"
                  >
                    <span>Ver telas reais</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-col items-center lg:col-span-5">
                <ColectorHeroMockup
                  screen={HERO_SCREEN}
                  allScreens={ALL_SCREENS}
                />
                <p className="mt-4 text-center text-xs text-sky-200/85">
                  Toque na tela para ampliar e navegar pelas 6 capturas reais do app
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. 4 Pilares */}
        <section className="bg-white py-16 sm:py-22">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-fms-cyan">
                Diferenciais técnicos
              </p>
              <h2 className="fms-section-title mt-2 font-display font-extrabold text-fms-navy">
                Por que adotar o ColectorQuali na sua operação.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.title}
                    className="rounded-2xl border border-fms-border border-l-4 border-l-fms-cyan bg-fms-surface/60 p-6 shadow-xs transition-colors hover:bg-fms-surface"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-fms-blue shadow-xs ring-1 ring-fms-border">
                      <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-extrabold text-fms-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* 3. Arquitetura Enxuta */}
            <div className="mt-12 rounded-3xl border border-fms-blue/30 bg-fms-navy p-7 text-white shadow-xl sm:p-9">
              <p className="text-xs font-bold uppercase tracking-wider text-fms-cyan-bright">
                Arquitetura enxuta • Sem servidores intermediários de terceiros
              </p>
              <div className="mt-6 grid grid-cols-1 items-stretch gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
                <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5">
                  <h3 className="font-display text-base font-extrabold text-fms-cyan-bright">
                    1. ColectorQuali (App)
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    Android APK / PWA, leitor laser ou câmera, banco local IndexedDB e
                    fila de envio offline.
                  </p>
                </div>

                <div className="flex justify-center text-fms-cyan-bright">
                  <ArrowRightLeft
                    className="h-6 w-6 rotate-90 md:rotate-0"
                    aria-hidden="true"
                  />
                </div>

                <div className="rounded-2xl border border-fms-cyan-bright/50 bg-fms-blue/35 p-5">
                  <h3 className="font-display text-base font-extrabold text-white">
                    2. API REST PASOE
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-sky-100">
                    Login Datasul, header multi-empresa, carga em blocos (chunks) e
                    sincronização segura.
                  </p>
                </div>

                <div className="flex justify-center text-fms-cyan-bright">
                  <ArrowRightLeft
                    className="h-6 w-6 rotate-90 md:rotate-0"
                    aria-hidden="true"
                  />
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5">
                  <h3 className="font-display text-base font-extrabold text-fms-cyan-bright">
                    3. ERP TOTVS Datasul
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    BOs Progress ABL oficiais: Inventário (CE0701/CE0712), Estoque
                    (CE0206), Requisições e OP.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Fluxo Completo de Inventário Físico */}
        <section
          id="telas-inventario"
          className="border-y border-fms-border/80 bg-fms-surface py-16 sm:py-22"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-wider text-fms-cyan">
                  Foco principal • Inventário Físico
                </p>
                <h2 className="fms-section-title mt-2 font-display font-extrabold text-fms-navy">
                  Fluxo completo CE0701 / CE0712 em telas reais do app.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Do bloqueio de fichas no ERP à apuração final em minutos: cada etapa
                  foi desenhada para leitura rápida com código de barras, validação
                  imediata de lote/endereço e rastreabilidade total do conferente.
                </p>
              </div>
              <span className="inline-flex w-fit shrink-0 rounded-xl bg-fms-navy px-4 py-2 font-mono text-xs font-bold text-fms-cyan-bright">
                CE0701 • CE0712
              </span>
            </div>

            <ColectorInventoryGrid
              screens={INVENTORY_SCREENS}
              allScreens={ALL_SCREENS}
            />

            {/* Governança e Auditoria */}
            <div className="mt-10 rounded-3xl border border-fms-border border-t-4 border-t-fms-blue bg-white p-6 shadow-xs sm:p-8">
              <h3 className="font-display text-lg font-extrabold text-fms-navy">
                Governança, Auditoria e Controle de Divergências no Inventário
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {AUDIT_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-fms-border bg-fms-surface/60 p-4"
                  >
                    <p className="flex items-center gap-1.5 text-sm font-bold text-fms-blue">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-fms-cyan"
                        aria-hidden="true"
                      />
                      <span>{item.title}</span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Offline-First & Demais Módulos */}
        <section className="bg-white py-16 sm:py-22">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ColectorOfflineShowcase
              screen={OFFLINE_SCREEN}
              allScreens={ALL_SCREENS}
              points={OFFLINE_POINTS}
            />

            <div className="mt-16">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-wider text-fms-cyan">
                  Módulos integrados ao Datasul
                </p>
                <h2 className="fms-section-title mt-2 font-display font-extrabold text-fms-navy">
                  Demais módulos disponíveis na mesma plataforma.
                </h2>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {OTHER_MODULES.map((mod) => {
                  const Icon = mod.icon;
                  return (
                    <article
                      key={mod.title}
                      className="rounded-2xl border border-fms-border border-t-4 border-t-fms-cyan bg-fms-surface/55 p-6 shadow-xs transition-colors hover:bg-white hover:shadow-md"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-fms-blue ring-1 ring-fms-border">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="rounded-md bg-fms-cyan/12 px-2.5 py-1 font-mono text-[11px] font-bold text-fms-blue">
                          {mod.tag}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-extrabold text-fms-navy">
                        {mod.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {mod.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Impacto Operacional & Implantação */}
        <section className="border-t border-fms-border/80 bg-fms-surface py-16 sm:py-22">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-fms-cyan">
                Resultados &amp; metodologia
              </p>
              <h2 className="fms-section-title mt-2 font-display font-extrabold text-fms-navy">
                Impacto operacional e implantação ágil.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {ROI_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-3xl border border-fms-cyan/30 bg-white p-7 text-center shadow-xs"
                >
                  <p className="font-display text-4xl font-extrabold text-fms-blue">
                    {metric.value}
                  </p>
                  <p className="mt-2 font-display text-base font-bold text-fms-navy">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{metric.sub}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ROLLOUT_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-fms-border border-l-4 border-l-fms-navy bg-white p-5"
                >
                  <span className="text-xs font-extrabold uppercase tracking-wider text-fms-cyan">
                    {item.step}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-fms-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* 7. CTA Final */}
            <div className="mt-14 flex flex-col items-start justify-between gap-8 rounded-3xl border border-fms-cyan/30 bg-gradient-to-br from-fms-navy to-fms-blue p-8 text-white shadow-xl lg:flex-row lg:items-center lg:p-10">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                  Agende uma demonstração no seu ambiente TOTVS Datasul.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-sky-100 sm:text-base">
                  Veja o <strong>ColectorQuali</strong> realizando contagens de
                  inventário ao vivo, online e offline, integrado diretamente ao seu
                  PASOE com toda a governança do ERP e acompanhamento da equipe{" "}
                  <strong>FMS Sistemas</strong>.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-fms-cyan px-6 py-3 text-sm font-bold text-fms-navy shadow-md transition-colors hover:bg-fms-cyan-bright"
                  >
                    <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                    <span>Falar no WhatsApp ({wa.display})</span>
                  </a>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Voltar para o início</span>
                  </Link>
                </div>
              </div>

              <div className="shrink-0 rounded-2xl border-2 border-fms-cyan-bright/60 bg-white px-5 py-3 shadow-lg">
                <Image
                  src="/images/logo-fms-horizontal.jpg"
                  alt="FMS Sistemas"
                  width={800}
                  height={428}
                  loading="lazy"
                  className="h-14 w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloating />
    </>
  );
}
