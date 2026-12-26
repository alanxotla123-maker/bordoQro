"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { formatMxn } from "@/lib/format";
import { TECHNIQUE_LABELS } from "@/features/quote/utils/pricing";
import type { Product } from "../types/catalog.types";
import { GarmentPreviewSvg } from "./garment-preview-svg";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedColorId, setSelectedColorId] = useState(
    product.colors[0]?.id ?? "",
  );
  const activeColor =
    product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];

  return (
    <article className="group flex min-w-0 flex-col border border-line bg-canvas transition-all duration-150 hover:-translate-y-0.5 hover:border-ink/30">
      <Link
        href={`/cotizar/${product.slug}`}
        className="relative block aspect-[4/5] w-full overflow-hidden bg-surface"
      >
        <div className="absolute inset-0 flex items-center justify-center p-5 sm:p-8">
          <GarmentPreviewSvg
            silhouette={product.silhouette}
            colorHex={activeColor?.hex ?? "#eeece1"}
            isDark={activeColor?.isDark}
            className="h-full w-full max-w-full transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link
              href={`/cotizar/${product.slug}`}
              className="text-base font-medium text-ink transition-colors hover:text-cobalt"
            >
              {product.name}
            </Link>
            <p className="mt-0.5 text-xs text-muted">
              {product.material} · {product.weightLabel}
            </p>
          </div>
          <p className="shrink-0 text-sm font-medium text-ink">
            {formatMxn(product.basePrice)}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center gap-2 sm:gap-1.5" role="group" aria-label={`Colores de ${product.name}`}>
            {product.colors.map((color) => (
              <button
                key={color.id}
                type="button"
                title={color.name}
                aria-label={color.name}
                aria-pressed={color.id === activeColor?.id}
                onClick={() => setSelectedColorId(color.id)}
                className={cn(
                  "h-7 w-7 rounded-full border transition-transform hover:scale-110 sm:h-5 sm:w-5",
                  color.id === activeColor?.id
                    ? "border-cobalt ring-2 ring-cobalt/25"
                    : "border-ink/20",
                )}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>

          <span className="text-xs text-muted">
            Min. {product.minOrder} pzs
          </span>
        </div>

        <div className="flex items-center justify-between border-t border-line pt-3 text-xs text-muted">
          <span>
            {product.techniques.map((t) => TECHNIQUE_LABELS[t]).join(" · ")}
          </span>
          <Link
            href={`/cotizar/${product.slug}`}
            className="font-medium text-cobalt transition-colors hover:text-cobalt-dark"
          >
            Personalizar
          </Link>
        </div>
      </div>
    </article>
  );
}
