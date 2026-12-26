"use client";

import type { GarmentSize } from "@/features/catalog/types/catalog.types";
import type { SizeQuantities } from "../schemas/quote.schema";

interface SizeSelectorProps {
  sizes: GarmentSize[];
  minOrder: number;
  quantities: SizeQuantities;
  totalUnits: number;
  discountRate: number;
  belowMinimum: boolean;
  onChange: (size: GarmentSize, quantity: number) => void;
}

export function SizeSelector({
  sizes,
  minOrder,
  quantities,
  totalUnits,
  discountRate,
  belowMinimum,
  onChange,
}: SizeSelectorProps) {
  return (
    <div className="space-y-3 lg:border-b lg:border-line lg:pb-6">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold tracking-wider text-ink uppercase">
          Tallas y cantidad
        </span>
        <span className="text-muted">
          Total: <strong className="text-ink">{totalUnits} pzs</strong>
          {discountRate > 0 && (
            <span className="ml-1.5 font-medium text-cobalt">
              -{Math.round(discountRate * 100)}%
            </span>
          )}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 sm:gap-2">
        {sizes.map((size) => (
          <label key={size} className="block space-y-1 text-center">
            <span className="block text-[11px] font-medium text-muted">
              {size}
            </span>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              max={5000}
              value={quantities[size] ?? 0}
              onChange={(event) => onChange(size, Number(event.target.value))}
              className="h-11 w-full border border-line bg-canvas text-center text-base text-ink outline-none transition-colors focus:border-cobalt sm:h-9 sm:text-sm"
            />
          </label>
        ))}
      </div>

      <p className="text-xs text-muted">
        {belowMinimum
          ? `Pedido minimo sugerido: ${minOrder} piezas para esta prenda.`
          : "Descuento por volumen desde 12 (5%), 25 (10%), 50 (16%) y 100 pzs (22%)."}
      </p>
    </div>
  );
}
