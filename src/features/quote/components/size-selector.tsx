"use client";

import type { GarmentSize } from "@/features/catalog/types/catalog.types";
import { cn } from "@/lib/cn";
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

const VOLUME_PRESETS = [12, 25, 50, 100];

function distributeAcrossSizes(
  sizes: GarmentSize[],
  targetTotal: number,
): Array<[GarmentSize, number]> {
  if (sizes.includes("UNI")) {
    return [["UNI", targetTotal]];
  }
  const core = sizes.filter((s) => s === "S" || s === "M" || s === "L");
  const pool = core.length > 0 ? core : sizes;
  const base = Math.floor(targetTotal / pool.length);
  const remainder = targetTotal % pool.length;

  return sizes.map((size) => {
    const idx = pool.indexOf(size);
    if (idx === -1) return [size, 0];
    return [size, base + (idx < remainder ? 1 : 0)];
  });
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
  function applyPreset(total: number) {
    for (const [size, qty] of distributeAcrossSizes(sizes, total)) {
      onChange(size, qty);
    }
  }

  function clearAll() {
    for (const size of sizes) {
      onChange(size, 0);
    }
  }

  function stepSize(size: GarmentSize, delta: number) {
    const current = quantities[size] ?? 0;
    onChange(size, Math.max(0, Math.min(5000, current + delta)));
  }

  function handleInputChange(size: GarmentSize, raw: string) {
    const digits = raw.replace(/\D/g, "");
    onChange(size, digits === "" ? 0 : Math.min(5000, Number(digits)));
  }

  return (
    <div className="space-y-4 lg:border-b lg:border-line lg:pb-6">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-semibold tracking-wider text-ink uppercase">
          Tallas y cantidad
        </span>
        <span className="inline-flex items-center gap-1.5 bg-surface px-2.5 py-1 text-muted">
          Total: <strong className="text-ink">{totalUnits} pzs</strong>
          {discountRate > 0 && (
            <span className="font-semibold text-cobalt">
              -{Math.round(discountRate * 100)}%
            </span>
          )}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {VOLUME_PRESETS.map((preset) => {
          const isActive = totalUnits === preset;
          return (
            <button
              key={preset}
              type="button"
              onClick={() => applyPreset(preset)}
              className={cn(
                "h-8 border px-2.5 text-xs font-medium transition-colors",
                isActive
                  ? "border-cobalt bg-cobalt text-cream"
                  : "border-line bg-canvas text-muted hover:border-ink/40 hover:text-ink",
              )}
            >
              {preset} pzs
            </button>
          );
        })}
        {totalUnits > 0 && (
          <button
            type="button"
            onClick={clearAll}
            className="ml-auto h-8 px-2 text-xs text-muted transition-colors hover:text-ink"
          >
            Limpiar
          </button>
        )}
      </div>

      <div className="space-y-2">
        {sizes.map((size) => {
          const value = quantities[size] ?? 0;
          return (
            <div
              key={size}
              className="flex items-center justify-between gap-3 border border-line bg-canvas px-3 py-2"
            >
              <span className="w-10 text-sm font-semibold text-ink">
                {size}
              </span>

              <div className="flex items-center">
                <button
                  type="button"
                  aria-label={`Quitar 1 pieza talla ${size}`}
                  disabled={value <= 0}
                  onClick={() => stepSize(size, -1)}
                  className="flex h-10 w-10 items-center justify-center border border-line bg-surface text-base font-medium text-ink transition-colors hover:border-ink/40 disabled:opacity-35 sm:h-8 sm:w-8 sm:text-sm"
                >
                  -
                </button>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  aria-label={`Piezas talla ${size}`}
                  value={value}
                  onFocus={(event) => event.currentTarget.select()}
                  onChange={(event) =>
                    handleInputChange(size, event.target.value)
                  }
                  className="h-10 w-16 border-y border-line bg-canvas text-center text-base font-medium text-ink outline-none focus:border-cobalt sm:h-8 sm:w-14 sm:text-sm"
                />
                <button
                  type="button"
                  aria-label={`Agregar 1 pieza talla ${size}`}
                  onClick={() => stepSize(size, 1)}
                  className="flex h-10 w-10 items-center justify-center border border-line bg-surface text-base font-medium text-ink transition-colors hover:border-ink/40 sm:h-8 sm:w-8 sm:text-sm"
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-muted">
        {belowMinimum
          ? `Pedido minimo sugerido: ${minOrder} piezas para esta prenda.`
          : "Descuento por volumen desde 12 (5%), 25 (10%), 50 (16%) y 100 pzs (22%)."}
      </p>
    </div>
  );
}
