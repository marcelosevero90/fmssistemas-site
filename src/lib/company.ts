export interface WhatsAppContact {
  id: string;
  label: string;
  display: string;
  phone: string;
  note: string;
}

export interface ProductInfo {
  id: string;
  name: string;
  badge: string;
  url: string;
  external: boolean;
  hostname: string;
  subtitle: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  accent: "cyan" | "blue" | "navy";
}

export interface ClientInfo {
  id: string;
  name: string;
  segment: string;
  logo: string;
  logoBg: "light" | "navy" | "henn";
  url?: string;
  detail?: string;
}

export const COMPANY = {
  name: "FMS Sistemas",
  legalName: "FMS CONSULTORIA E TECNOLOGIA LTDA",
  cnpj: "44.851.230/0001-30",
  foundedYear: 2022,
  foundedCity: "Mondaí, SC",
  headquarters: "Joinville, SC",
  headquartersSince: 2026,
  tagline: "Especialista em TOTVS Datasul e Inteligência Artificial",
  domain: "https://fmssistemas.com.br",
  email: "contato@fmssistemas.com.br",
  experienceYears: "17+",
  datasulIntegrations: [
    "Olist",
    "RD Station",
    "Multi CTe (Multisoftware)",
    "Varejo Online",
    "Magento",
    "Nimbi",
    "Salesforce",
    "EasyPallet",
    "Bradesco",
    "Cielo",
  ],
  whatsapps: [
    {
      id: "wa-1",
      label: "WhatsApp",
      display: "(49) 9 9838-8190",
      phone: "5549998388190",
      note: "Atendimento comercial, projetos e consultoria",
    },
  ] satisfies WhatsAppContact[],
  products: [
    {
      id: "selonfs",
      name: "Selo NFS",
      badge: "Fiscal & Gestão • SaaS",
      url: "https://selonfs.fmssistemas.com.br",
      external: true,
      hostname: "selonfs.fmssistemas.com.br",
      subtitle: "Emissão simples de NFS-e pelo celular e computador",
      description:
        "Emita nota fiscal de serviço em menos de 30 segundos, sem depender de um ERP pesado. Ideal para prestadores de serviço, consultórios e empresas que buscam agilidade, com Ordens de Serviço e Agenda da Equipe integradas.",
      highlights: [
        "Emissão rápida de NFS-e com preenchimento automático via CNPJ",
        "Ordens de Serviço e Agenda da Equipe integradas",
        "Envio em 1 toque por WhatsApp e PDF + XML por e-mail",
        "Arquivamento automático de XMLs no Google Drive",
      ],
      ctaLabel: "Acessar Selo NFS",
      accent: "cyan",
    },
    {
      id: "orqbots",
      name: "OrqBots",
      badge: "Inteligência Artificial • Operações 24/7",
      url: "https://orqbots.com.br",
      external: true,
      hostname: "orqbots.com.br",
      subtitle: "Bots autônomos para ERP, servidores e operações",
      description:
        "Bots especialistas que vigiam ERP, servidores, filas e projetos 24 horas por dia. Você solicita por texto ou voz, os agentes trabalham em paralelo e nenhuma ação sensível é executada sem a sua aprovação.",
      highlights: [
        "Monitoramento contínuo 24/7 de ERP, servidores e filas",
        "Acionamento simples por texto ou voz com execução em paralelo",
        "Governança total: ações sensíveis exigem aprovação humana",
        "Arquitetura preparada para operações críticas corporativas",
      ],
      ctaLabel: "Acessar OrqBots",
      accent: "blue",
    },
    {
      id: "colectorquali",
      name: "ColectorQuali",
      badge: "App Mobile • TOTVS Datasul",
      url: "/produtos/colectorquali",
      external: false,
      hostname: "Android APK / PWA • PASOE",
      subtitle: "Coletor industrial offline-first integrado aos módulos do TOTVS Datasul",
      description:
        "Aplicativo móvel integrado nativamente às Business Objects do TOTVS Datasul 12 via PASOE. Execute inventário físico (CE0701/CE0712), transferências, requisições e reportes de produção em coletores Android ou smartphones — mesmo sem Wi-Fi.",
      highlights: [
        "Operação 100% offline-first com fila automática de sincronização",
        "Inventário físico completo: 1ª, 2ª e 3ª contagem + ficha avulsa em campo",
        "Integração nativa às BOs Datasul: CE0701/CE0712, CE0206, CD1409 e SFC/PCP",
        "Compatível com coletores Zebra, Honeywell, Datalogic e smartphones Android",
      ],
      ctaLabel: "Ver telas e recursos",
      accent: "navy",
    },
    {
      id: "hiperfome",
      name: "Hiper Fome",
      badge: "Delivery & Food • SaaS",
      url: "https://hiperfome.fmssistemas.com.br",
      external: true,
      hostname: "hiperfome.fmssistemas.com.br",
      subtitle: "Plataforma de delivery online sem comissão por pedido",
      description:
        "Plataforma de pedidos online pelo celular ou computador que permite a restaurantes e lanchonetes terem seu próprio app de delivery com link exclusivo para WhatsApp e Instagram, acompanhamento em tempo real e zero comissão sobre vendas.",
      highlights: [
        "App próprio de delivery com link exclusivo para WhatsApp e Instagram",
        "Zero comissão por pedido — mensalidade fixa para restaurantes e lanchonetes",
        "Cardápio digital completo com acompanhamento de pedidos em tempo real",
        "Presença gratuita na vitrine de restaurantes do Hiper Fome",
      ],
      ctaLabel: "Acessar Hiper Fome",
      accent: "cyan",
    },
    {
      id: "clinicavende",
      name: "ClínicaVende",
      badge: "IA para Clínicas • SaaS",
      url: "https://clinicavende.fmssistemas.com.br",
      external: true,
      hostname: "clinicavende.fmssistemas.com.br",
      subtitle: "Propostas com IA e recuperação de pacientes pelo WhatsApp",
      description:
        "Aumente o fechamento de avaliações em clínicas odontológicas, médicas e de estética sem trocar seu sistema atual. Dite o plano em 30 segundos, deixe a IA montar uma proposta interativa, acompanhe aberturas e recupere orçamentos pelo WhatsApp.",
      highlights: [
        "Propostas interativas geradas por IA com ditado por voz em 30 segundos",
        "Rastreamento de aberturas e Copiloto de Objeções para a recepção",
        "Follow-up no WhatsApp (D+2, D+5, D+15 e lembretes de retorno)",
        "Avaliações no Google Maps + conformidade CRO/CFM e LGPD",
      ],
      ctaLabel: "Acessar ClínicaVende",
      accent: "blue",
    },
    {
      id: "impulsovendas",
      name: "ImpulsoVendas",
      badge: "Prospecção B2B • Desktop",
      url: "https://impulsovendas.fmssistemas.com.br",
      external: true,
      hostname: "impulsovendas.fmssistemas.com.br",
      subtitle: "Prospecção B2B e disparo no WhatsApp e E-mail direto do PC",
      description:
        "Aplicativo Windows para prospectar empresas reais por cidade e segmento, cadastrar seus produtos e disparar mensagens personalizadas com imagem no WhatsApp (QR Code) e E-mail (SMTP) — 100% local e privado no seu computador.",
      highlights: [
        "Agente de prospecção B2B por cidade e segmento (CNPJ e sites)",
        "Disparo automático no WhatsApp com proteção anti-ban e imagem",
        "Envio de e-mail HTML em massa via SMTP com gerador 1080×1080",
        "Banco local SQLite privado, follow-up e atualização em 1 clique",
      ],
      ctaLabel: "Acessar ImpulsoVendas",
      accent: "navy",
    },
  ] satisfies ProductInfo[],
  clients: [
    {
      id: "moveis-henn",
      name: "Móveis Henn",
      segment: "Indústria Moveleira",
      logo: "/images/clients/moveis-henn.png",
      logoBg: "henn",
      url: "https://www.henn.com.br/",
    },
    {
      id: "caldo-bom",
      name: "Caldo Bom Alimentos",
      segment: "Indústria Alimentícia",
      logo: "/images/clients/caldo-bom.svg",
      logoBg: "navy",
      url: "https://caldobom.com.br/",
    },
    {
      id: "alcast-do-brasil",
      name: "Alcast do Brasil",
      segment: "Indústria de Alumínio",
      logo: "/images/clients/alcast-do-brasil.png",
      logoBg: "light",
      url: "https://alcast.com.br/",
    },
    {
      id: "tres-irmas",
      name: "Três Irmãs Desentupidora",
      segment: "Serviços e Saneamento",
      logo: "/images/clients/tres-irmas.jpeg",
      logoBg: "light",
      url: "https://tresirmasdesentupidora.com.br/",
    },
    {
      id: "francieli-moda",
      name: "Francieli Moda e Vestuário",
      segment: "Confecção e Vestuário",
      logo: "/images/clients/francieli-moda.svg",
      logoBg: "light",
      detail: "CNPJ 40.402.429/0001-20",
    },
    {
      id: "moveis-sao-domingos",
      name: "Móveis São Domingos Ltda",
      segment: "Indústria Moveleira",
      logo: "/images/clients/moveis-sao-domingos.svg",
      logoBg: "light",
      detail: "CNPJ 79.249.504/0001-08",
    },
  ] satisfies ClientInfo[],
  navLinks: [
    { href: "/#especialidades", label: "Especialidades" },
    { href: "/#produtos", label: "Produtos" },
    { href: "/#clientes", label: "Clientes" },
    { href: "/#sobre", label: "Sobre" },
    { href: "/#contato", label: "Contato" },
  ],
  subjects: [
    "TOTVS Datasul",
    "Inteligência Artificial",
    "Criação de Sites Personalizados",
    "Sistemas Personalizados para o Negócio",
    "Suporte a Sistemas Sob Demanda",
    "Selo NFS",
    "OrqBots",
    "ColectorQuali",
    "Hiper Fome",
    "ClínicaVende",
    "ImpulsoVendas",
  ],
} as const;

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
