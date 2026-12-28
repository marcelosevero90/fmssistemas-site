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
  hostname: string;
  subtitle: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  accent: "cyan" | "blue";
}

export const COMPANY = {
  name: "FMS Sistemas",
  tagline: "Especialista em TOTVS Datasul e Inteligência Artificial",
  domain: "https://fmssistemas.com.br",
  email: "contato@fmssistemas.com.br",
  experienceYears: "17+",
  whatsapps: [
    {
      id: "wa-1",
      label: "WhatsApp 1",
      display: "(49) 9 8859-5456",
      phone: "5549988595456",
      note: "Atendimento comercial e projetos",
    },
    {
      id: "wa-2",
      label: "WhatsApp 2",
      display: "(49) 9 9838-8190",
      phone: "5549998388190",
      note: "Suporte técnico e consultoria",
    },
  ] satisfies WhatsAppContact[],
  products: [
    {
      id: "selonfs",
      name: "Selo NFS",
      badge: "Fiscal & Gestão • SaaS",
      url: "https://selonfs.fmssistemas.com.br",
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
  ] satisfies ProductInfo[],
  navLinks: [
    { href: "#especialidades", label: "Especialidades" },
    { href: "#produtos", label: "Produtos" },
    { href: "#sobre", label: "Sobre" },
    { href: "#contato", label: "Contato" },
  ],
  subjects: [
    "TOTVS Datasul",
    "Inteligência Artificial",
    "Selo NFS",
    "OrqBots",
    "Desenvolvimento Sob Medida",
  ],
} as const;

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
