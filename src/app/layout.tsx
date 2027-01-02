import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/lib/company";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display-src",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-src",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-src",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B1F3A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.domain),
  title: {
    default: "FMS Sistemas — Especialista em TOTVS Datasul e Inteligência Artificial",
    template: "%s | FMS Sistemas",
  },
  description:
    "Empresa de software com mais de 17 anos de experiência em TOTVS Datasul e Inteligência Artificial. Sites e sistemas personalizados, suporte sob demanda e produtos: Selo NFS, OrqBots, ColectorQuali, Hiper Fome, ClínicaVende e ImpulsoVendas.",
  keywords: [
    "FMS Sistemas",
    "TOTVS Datasul",
    "Progress ABL",
    "OpenEdge",
    "Inteligência Artificial",
    "Agentes de IA",
    "Automação ERP",
    "Criação de Sites Personalizados",
    "Sistemas Personalizados",
    "Suporte a Sistemas Sob Demanda",
    "Selo NFS",
    "OrqBots",
    "ColectorQuali",
    "Hiper Fome",
    "ClínicaVende",
    "ImpulsoVendas",
    "Coletor de Dados Datasul",
    "Desenvolvimento de software",
  ],
  authors: [{ name: "FMS Sistemas", url: COMPANY.domain }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: COMPANY.domain,
    siteName: COMPANY.name,
    title: "FMS Sistemas — Especialista em TOTVS Datasul e Inteligência Artificial",
    description:
      "Mais de 17 anos em TOTVS Datasul, IA, criação de sites e sistemas personalizados e suporte sob demanda. Produtos: Selo NFS, OrqBots, ColectorQuali, Hiper Fome, ClínicaVende e ImpulsoVendas.",
    images: [
      {
        url: "/images/logo-fms-square.jpg",
        width: 1024,
        height: 1024,
        alt: "FMS Sistemas",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "FMS Sistemas — Especialista em TOTVS Datasul e Inteligência Artificial",
    description:
      "TOTVS Datasul, IA, sites e sistemas personalizados e suporte sob demanda. Produtos: Selo NFS, OrqBots, ColectorQuali, Hiper Fome, ClínicaVende e ImpulsoVendas.",
    images: ["/images/logo-fms-square.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  legalName: COMPANY.legalName,
  taxID: COMPANY.cnpj,
  foundingDate: String(COMPANY.foundedYear),
  foundingLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mondaí",
      addressRegion: "SC",
      addressCountry: "BR",
    },
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Joinville",
    addressRegion: "SC",
    addressCountry: "BR",
  },
  url: COMPANY.domain,
  logo: `${COMPANY.domain}/images/logo-fms-square.jpg`,
  email: COMPANY.email,
  description:
    "Empresa de software especialista em TOTVS Datasul com profissionais com mais de 17 anos de experiência e especialista em Inteligência Artificial.",
  contactPoint: COMPANY.whatsapps.map((w) => ({
    "@type": "ContactPoint",
    telephone: `+${w.phone}`,
    contactType: "customer service",
    availableLanguage: ["Portuguese"],
    areaServed: "BR",
  })),
  owns: COMPANY.products.map((p) => ({
    "@type": "SoftwareApplication",
    name: p.name,
    url: p.url.startsWith("/") ? `${COMPANY.domain}${p.url}` : p.url,
    description: p.subtitle,
    applicationCategory: "BusinessApplication",
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-white text-fms-navy selection:bg-fms-cyan/20 selection:text-fms-navy">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
