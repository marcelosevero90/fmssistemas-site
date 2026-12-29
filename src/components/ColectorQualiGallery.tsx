"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export interface ColectorScreen {
  id: string;
  src: string;
  alt: string;
  step?: string;
  title: string;
  caption: string;
  highlights?: string[];
}

interface PhoneButtonProps {
  screen: ColectorScreen;
  onOpen: (id: string) => void;
  sizeClass?: string;
  priority?: boolean;
}

function PhoneMockupButton({
  screen,
  onOpen,
  sizeClass = "w-[180px] sm:w-[200px]",
  priority = false,
}: PhoneButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(screen.id)}
      aria-label={`Ampliar tela: ${screen.title}`}
      className="group relative inline-flex flex-col items-center rounded-[2rem] border-2 border-slate-700 bg-slate-900 p-2 shadow-2xl shadow-fms-navy/25 transition-transform hover:-translate-y-0.5 hover:border-fms-cyan-bright focus-visible:outline-offset-4"
    >
      <span
        className="mb-1.5 h-1.5 w-12 rounded-full bg-slate-700"
        aria-hidden="true"
      />
      <div
        className={`relative overflow-hidden rounded-[1.35rem] bg-white ${sizeClass} aspect-[780/1520]`}
      >
        <Image
          src={screen.src}
          alt={screen.alt}
          width={780}
          height={1520}
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          className="h-full w-full object-cover object-top"
        />
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-fms-navy/0 opacity-0 transition-all group-hover:bg-fms-navy/30 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-fms-navy/90 px-3 py-1.5 text-xs font-semibold text-white shadow-md">
            <Expand className="h-3.5 w-3.5 text-fms-cyan-bright" aria-hidden="true" />
            Ampliar
          </span>
        </span>
      </div>
    </button>
  );
}

interface LightboxState {
  activeId: string | null;
  onClose: () => void;
  onSelect: (id: string) => void;
  screens: ColectorScreen[];
}

function LightboxDialog({ activeId, onClose, onSelect, screens }: LightboxState) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Fallback obrigatório para navegadores sem suporte nativo a <dialog closedby="any">
    const handleFallbackClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isDialogContent) {
        dialog.close();
      }
    };

    const hasNativeClosedBy = "closedBy" in HTMLDialogElement.prototype;
    if (!hasNativeClosedBy) {
      dialog.addEventListener("click", handleFallbackClick);
    }

    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);

    return () => {
      if (!hasNativeClosedBy) {
        dialog.removeEventListener("click", handleFallbackClick);
      }
      dialog.removeEventListener("close", handleClose);
    };
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeId) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeId]);

  const currentIndex = screens.findIndex((s) => s.id === activeId);
  const current = currentIndex >= 0 ? screens[currentIndex] : null;

  const goPrev = () => {
    if (!screens.length) return;
    const nextIdx = (currentIndex - 1 + screens.length) % screens.length;
    onSelect(screens[nextIdx].id);
  };

  const goNext = () => {
    if (!screens.length) return;
    const nextIdx = (currentIndex + 1) % screens.length;
    onSelect(screens[nextIdx].id);
  };

  return (
    <dialog
      ref={dialogRef}
      className="fms-lightbox"
      aria-labelledby="colector-lightbox-title"
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
    >
      {current && (
        <div className="mx-auto flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-fms-navy text-white shadow-2xl">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-fms-cyan-bright">
                Tela {currentIndex + 1} de {screens.length}
                {current.step ? ` • ${current.step}` : ""}
              </p>
              <h2
                id="colector-lightbox-title"
                className="truncate font-display text-base font-bold text-white sm:text-lg"
              >
                {current.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Fechar visualização"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center overflow-auto bg-fms-navy-dark/70 px-4 py-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white shadow-xl max-h-[60dvh] aspect-[780/1520]">
              <Image
                src={current.src}
                alt={current.alt}
                width={780}
                height={1520}
                className="h-full max-h-[60dvh] w-auto object-contain"
              />
            </div>
            <p className="mt-4 max-w-md text-center text-sm text-sky-100/90">
              {current.caption}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-3">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/8 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15 sm:text-sm"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Anterior
            </button>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-xl bg-fms-cyan px-4 py-2 text-xs font-semibold text-fms-navy transition-colors hover:bg-fms-cyan-bright sm:text-sm"
            >
              Fechar
            </button>
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/8 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15 sm:text-sm"
            >
              Próxima
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function ColectorHeroMockup({
  screen,
  allScreens,
}: {
  screen: ColectorScreen;
  allScreens: ColectorScreen[];
}) {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <>
      <PhoneMockupButton
        screen={screen}
        onOpen={setActiveId}
        sizeClass="w-[210px] sm:w-[235px]"
        priority
      />
      <LightboxDialog
        activeId={activeId}
        onClose={() => setActiveId(null)}
        onSelect={setActiveId}
        screens={allScreens}
      />
    </>
  );
}

export function ColectorInventoryGrid({
  screens,
  allScreens,
}: {
  screens: ColectorScreen[];
  allScreens: ColectorScreen[];
}) {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <>
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {screens.map((screen) => (
          <article
            key={screen.id}
            className="@container grid grid-cols-1 items-center gap-6 rounded-3xl border border-fms-border bg-white p-6 shadow-sm transition-shadow hover:shadow-lg sm:grid-cols-[170px_1fr] sm:p-7"
          >
            <div className="flex justify-center">
              <PhoneMockupButton
                screen={screen}
                onOpen={setActiveId}
                sizeClass="w-[155px] sm:w-[150px]"
              />
            </div>
            <div>
              {screen.step && (
                <span className="inline-block rounded-full bg-fms-cyan/12 px-3 py-1 text-xs font-bold uppercase tracking-wide text-fms-blue">
                  {screen.step}
                </span>
              )}
              <h3 className="mt-3 font-display text-xl font-extrabold text-fms-navy">
                {screen.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {screen.caption}
              </p>
              {screen.highlights && screen.highlights.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-fms-border/80 pt-4">
                  {screen.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-fms-cyan"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>

      <LightboxDialog
        activeId={activeId}
        onClose={() => setActiveId(null)}
        onSelect={setActiveId}
        screens={allScreens}
      />
    </>
  );
}

export function ColectorOfflineShowcase({
  screen,
  allScreens,
  points,
}: {
  screen: ColectorScreen;
  allScreens: ColectorScreen[];
  points: { title: string; description: string }[];
}) {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-fms-border bg-fms-surface p-7 shadow-sm sm:p-10 lg:grid-cols-12">
        <div className="flex justify-center lg:col-span-4">
          <PhoneMockupButton
            screen={screen}
            onOpen={setActiveId}
            sizeClass="w-[200px] sm:w-[220px]"
          />
        </div>
        <div className="lg:col-span-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-fms-cyan">
            Operação contínua sem queda
          </p>
          <h2 className="fms-section-title mt-2 font-display font-extrabold text-fms-navy">
            Sincronização Offline-First &amp; Segurança de Dados
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Mesmo com o aparelho em modo avião ou em pontos cegos de sinal Wi-Fi
            (galpões, câmaras frias ou pátios), nenhuma leitura é perdida. O operador
            visualiza a fila de pendências e o app sincroniza automaticamente quando a
            rede é restabelecida.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {points.map((point) => (
              <div
                key={point.title}
                className="rounded-2xl border border-fms-border border-l-4 border-l-fms-cyan bg-white p-5 shadow-xs"
              >
                <h3 className="font-display text-base font-bold text-fms-navy">
                  {point.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <LightboxDialog
        activeId={activeId}
        onClose={() => setActiveId(null)}
        onSelect={setActiveId}
        screens={allScreens}
      />
    </>
  );
}
