"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { CATEGORY_LABELS } from "../data/products";
import type { GarmentCategory, Product } from "../types/catalog.types";
import { ProductCard } from "./product-card";

interface CatalogGridProps {
  products: Product[];
}

const FILTER_KEYS: Array<GarmentCategory | "todos"> = [
  "todos",
  "playeras",
  "hoodies",
  "polos",
  "gorras",
  "totes",
];

export function CatalogGrid({ products }: CatalogGridProps) {
  const [category, setCategory] = useState<GarmentCategory | "todos">("todos");

  const visibleProducts =
    category === "todos"
      ? products
      : products.filter((item) => item.category === category);

  return (
    <div className="space-y-6 sm:space-y-8">
      <div
        className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto border-b border-line px-4 pb-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-5"
        role="tablist"
        aria-label="Filtrar prendas por categoria"
      >
        {FILTER_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={category === key}
            onClick={() => setCategory(key)}
            className={cn(
              "h-10 shrink-0 border px-4 text-sm whitespace-nowrap transition-colors sm:h-9",
              category === key
                ? "border-cobalt bg-cobalt text-cream"
                : "border-line bg-canvas text-muted hover:border-ink/30 hover:text-ink",
            )}
          >
            {CATEGORY_LABELS[key]}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
