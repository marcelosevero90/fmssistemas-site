import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/lib/company";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-fms-navy-dark text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Marca */}
          <div className="lg:col-span-4">
            <div className="inline-block rounded-2xl border-2 border-fms-blue bg-white px-5 py-3 shadow-md">
              <Image
                src="/images/logo-fms-horizontal.jpg"
                alt="FMS Sistemas"
                width={800}
                height={428}
                loading="lazy"
                className="h-14 w-auto object-contain"
              />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-300">
              Especialista em TOTVS Datasul com mais de 17 anos de experiência e soluções
              em Inteligência Artificial para empresas que buscam eficiência e escala.
            </p>
            <div className="mt-4 space-y-1 text-xs text-slate-400">
              <p className="font-semibold text-slate-200">{COMPANY.legalName}</p>
              <p className="font-mono">CNPJ: {COMPANY.cnpj}</p>
              <p>Sediada em {COMPANY.headquarters}</p>
            </div>
          </div>

          {/* Navegação */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-fms-cyan-bright">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COMPANY.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Produtos */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-fms-cyan-bright">
              Produtos
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {COMPANY.products.map((product) => (
                <li key={product.id}>
                  {product.external ? (
                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
                    >
                      <span className="font-semibold">{product.name}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-fms-cyan-bright transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <Link
                      href={product.url}
                      className="group inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
                    >
                      <span className="font-semibold">{product.name}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-fms-cyan-bright transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                  <p className="font-mono text-xs text-slate-400">
                    {product.hostname}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-fms-cyan-bright">
              Contato
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex items-center gap-2 break-all text-slate-200 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-fms-cyan-bright" aria-hidden="true" />
                  <span>{COMPANY.email}</span>
                </a>
              </li>
              {COMPANY.whatsapps.map((wa) => (
                <li key={wa.id}>
                  <a
                    href={buildWhatsAppUrl(
                      wa.phone,
                      "Olá! Vim pelo site da FMS Sistemas."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-slate-200 transition-colors hover:text-white"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{wa.display}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 pb-16 text-xs text-slate-400 sm:flex-row sm:items-center sm:pb-8 sm:pe-36">
          <p>
            © {year} {COMPANY.name} • CNPJ {COMPANY.cnpj}. Todos os direitos reservados.
          </p>
          <p>TOTVS Datasul • Inteligência Artificial • Engenharia de Software</p>
        </div>
      </div>
    </footer>
  );
}
