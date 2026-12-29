"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, MessageCircle } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/lib/company";

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (
      typeof HTMLElement !== "undefined" &&
      !Object.hasOwn(HTMLElement.prototype, "popover")
    ) {
      import("@oddbird/popover-polyfill").catch(() => {
        // Fallback silencioso caso não carregue
      });
    }

    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let lastWideWidth = -1;
    let rafId = 0;

    const syncLayout = (forceMeasure = false) => {
      const currentWidth = header.clientWidth;
      const wasWide = header.classList.contains("is-wide");

      // Se já está colapsado e não cresceu desde a última tentativa, evita thrashing
      if (!forceMeasure && !wasWide && lastWideWidth > 0 && currentWidth <= lastWideWidth) {
        return;
      }

      let menuWasOpen = false;
      try {
        menuWasOpen = !wasWide && menu.matches(":popover-open");
      } catch {
        menuWasOpen = false;
      }

      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");

      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (fits) {
        lastWideWidth = -1;
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        lastWideWidth = currentWidth;
        if (menuWasOpen && typeof menu.showPopover === "function") {
          try {
            menu.showPopover();
          } catch {
            // Ignora se ainda não estiver pronto
          }
        }
      }

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    syncLayout(true);

    const observer = new ResizeObserver(() => {
      syncLayout(false);
    });
    observer.observe(header);
    observer.observe(menu);

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => syncLayout(true)).catch(() => {});
    }

    const onToggle = (e: Event) => {
      const toggleEvent = e as ToggleEvent;
      setMenuOpen(toggleEvent.newState === "open");
    };
    menu.addEventListener("toggle", onToggle);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      menu.removeEventListener("toggle", onToggle);
    };
  }, []);

  const handleNavLinkClick = () => {
    const header = headerRef.current;
    const menu = menuRef.current;
    if (!header || !menu) return;
    if (!header.classList.contains("is-wide") && typeof menu.hidePopover === "function") {
      try {
        if (menu.matches(":popover-open")) {
          menu.hidePopover();
        }
      } catch {
        // noop
      }
    }
  };

  const primaryWaUrl = buildWhatsAppUrl(
    COMPANY.whatsapps[0].phone,
    "Olá! Vim pelo site da FMS Sistemas e gostaria de falar com um especialista."
  );

  return (
    <header
      ref={headerRef}
      className="site-header sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-fms-border/80"
    >
      <div
        ref={innerRef}
        className="header-inner mx-auto flex h-24 sm:h-28 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="flex items-center gap-2 rounded-xl border-2 border-fms-blue bg-white px-4 py-1.5 shadow-sm transition-colors hover:border-fms-cyan focus-visible:outline-offset-4"
          aria-label="FMS Sistemas — Início"
        >
          <Image
            src="/images/logo-fms-horizontal.jpg"
            alt="FMS Sistemas"
            width={800}
            height={428}
            priority
            fetchPriority="high"
            className="h-16 w-auto sm:h-20 object-contain"
          />
        </Link>

        <nav className="site-nav flex items-center" aria-label="Navegação principal">
          <button
            className="menu-button inline-flex items-center gap-2 rounded-xl border border-fms-border bg-white px-3.5 py-2 text-sm font-semibold text-fms-navy shadow-sm transition-colors hover:bg-fms-surface"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            {...({
              popovertarget: "site-menu",
              popovertargetaction: "toggle",
            } as React.ButtonHTMLAttributes<HTMLButtonElement>)}
          >
            <Menu className="h-4 w-4 text-fms-blue" aria-hidden="true" />
            <span>Menu</span>
          </button>

          <ul
            ref={menuRef}
            id="site-menu"
            className="site-menu list-none"
            {...({ popover: "auto" } as React.HTMLAttributes<HTMLUListElement>)}
          >
            {COMPANY.navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={handleNavLinkClick}
                  className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-fms-navy/85 transition-colors hover:bg-fms-surface hover:text-fms-blue md:py-2"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 md:pt-0 md:ps-2">
              <a
                href={primaryWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavLinkClick}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-fms-navy px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-fms-blue md:w-auto md:py-2"
              >
                <MessageCircle className="h-4 w-4 text-fms-cyan-bright" aria-hidden="true" />
                <span>Falar no WhatsApp</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
