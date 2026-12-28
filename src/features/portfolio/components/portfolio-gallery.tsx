"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { mediaUrl } from "@/lib/media-storage";
import { PORTFOLIO_CATEGORY_LABELS } from "../data/portfolio";
import type { PortfolioCategory, PortfolioItem } from "../types/portfolio.types";

interface PortfolioGalleryProps {
  items: PortfolioItem[];
  showFilters?: boolean;
}

const FILTER_KEYS: Array<PortfolioCategory | "todos"> = [
  "todos",
  "gorras",
  "parches",
  "hoodies",
  "uniformes",
];

export function PortfolioGallery({
  items,
  showFilters = true,
}: PortfolioGalleryProps) {
  const [category, setCategory] = useState<PortfolioCategory | "todos">("todos");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    category === "todos"
      ? items
      : items.filter((item) => item.category === category);

  const activeItem =
    activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, visibleItems.length]);

  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-8">
      {showFilters && (
        <div
          className="no-scrollbar flex gap-2 overflow-x-auto border-b border-line pb-4 sm:flex-wrap sm:overflow-visible sm:pb-5"
          role="tablist"
          aria-label="Filtrar trabajos realizados"
        >
          {FILTER_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={category === key}
              onClick={() => {
                setCategory(key);
                setActiveIndex(null);
              }}
              className={cn(
                "h-10 shrink-0 border px-4 text-sm whitespace-nowrap transition-colors sm:h-9",
                category === key
                  ? "border-cobalt bg-cobalt text-cream"
                  : "border-line bg-canvas text-muted hover:border-ink/30 hover:text-ink",
              )}
            >
              {PORTFOLIO_CATEGORY_LABELS[key]}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {visibleItems.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Ver ${item.title}`}
            className="group relative block aspect-[4/5] w-full overflow-hidden border border-line bg-surface text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
          >
            <img
              src={mediaUrl(item.key)}
              alt={item.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            aria-label="Cerrar vista"
            onClick={() => setActiveIndex(null)}
            className="fixed top-4 right-4 flex h-11 w-11 items-center justify-center bg-canvas/15 text-cream transition-colors hover:bg-canvas/25"
          >
            <X className="h-5 w-5" />
          </button>

          {visibleItems.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Foto anterior"
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveIndex(
                    (activeIndex - 1 + visibleItems.length) %
                      visibleItems.length,
                  );
                }}
                className="fixed left-3 flex h-11 w-11 items-center justify-center bg-canvas/15 text-cream transition-colors hover:bg-canvas/25 sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Siguiente foto"
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveIndex((activeIndex + 1) % visibleItems.length);
                }}
                className="fixed right-3 flex h-11 w-11 items-center justify-center bg-canvas/15 text-cream transition-colors hover:bg-canvas/25 sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[88svh] w-full max-w-3xl flex-col items-center gap-3"
          >
            <img
              src={mediaUrl(activeItem.key)}
              alt={activeItem.title}
              className="max-h-[78svh] w-auto max-w-full object-contain"
            />
            <p className="text-center text-xs text-cream/80">
              {activeItem.title} · {activeItem.technique}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
