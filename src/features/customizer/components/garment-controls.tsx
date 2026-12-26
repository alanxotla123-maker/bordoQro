"use client";

import type {
  GarmentView,
  Product,
  Technique,
} from "@/features/catalog/types/catalog.types";
import { TECHNIQUE_LABELS } from "@/features/quote/utils/pricing";
import { cn } from "@/lib/cn";

interface GarmentControlsProps {
  product: Product;
  colorId: string;
  view: GarmentView;
  placementId: string;
  technique: Technique;
  includeDigitizing: boolean;
  onColorChange: (colorId: string) => void;
  onViewChange: (view: GarmentView) => void;
  onPlacementChange: (placementId: string) => void;
  onTechniqueChange: (technique: Technique) => void;
  onDigitizingChange: (value: boolean) => void;
}

export function GarmentControls({
  product,
  colorId,
  view,
  placementId,
  technique,
  includeDigitizing,
  onColorChange,
  onViewChange,
  onPlacementChange,
  onTechniqueChange,
  onDigitizingChange,
}: GarmentControlsProps) {
  const activeColor =
    product.colors.find((c) => c.id === colorId) ?? product.colors[0];

  return (
    <div className="space-y-5 lg:space-y-6 lg:border-b lg:border-line lg:pb-6">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold tracking-wider text-ink uppercase">
            Color
          </span>
          <span className="text-muted">{activeColor?.name}</span>
        </div>
        <div className="flex flex-wrap gap-2.5 sm:gap-2">
          {product.colors.map((color) => (
            <button
              key={color.id}
              type="button"
              onClick={() => onColorChange(color.id)}
              aria-label={color.name}
              aria-pressed={color.id === colorId}
              className={cn(
                "h-10 w-10 rounded-full border transition-transform hover:scale-105 sm:h-8 sm:w-8",
                color.id === colorId
                  ? "border-cobalt ring-2 ring-cobalt/30"
                  : "border-ink/20",
              )}
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        <span className="block text-xs font-semibold tracking-wider text-ink uppercase">
          Vista
        </span>
        <div className="grid grid-cols-2 gap-2">
          {(["front", "back"] as GarmentView[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onViewChange(item)}
              className={cn(
                "h-11 border text-sm transition-colors sm:h-9",
                view === item
                  ? "border-cobalt bg-cobalt text-cream"
                  : "border-line bg-canvas text-muted hover:text-ink",
              )}
            >
              {item === "front" ? "Frente" : "Espalda"}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        <span className="block text-xs font-semibold tracking-wider text-ink uppercase">
          Ubicacion
        </span>
        <div className="flex flex-wrap gap-2">
          {product.printZones.map((zone) => (
            <button
              key={zone.id}
              type="button"
              onClick={() => onPlacementChange(zone.id)}
              className={cn(
                "min-h-[40px] border px-3.5 py-1.5 text-xs transition-colors sm:min-h-0 sm:px-3",
                placementId === zone.id
                  ? "border-cobalt bg-cobalt/10 font-medium text-cobalt"
                  : "border-line bg-canvas text-muted hover:text-ink",
              )}
            >
              {zone.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        <span className="block text-xs font-semibold tracking-wider text-ink uppercase">
          Tecnica
        </span>
        <div className="grid grid-cols-2 gap-2">
          {product.techniques.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onTechniqueChange(item)}
              className={cn(
                "h-11 border text-sm transition-colors sm:h-9",
                technique === item
                  ? "border-cobalt bg-cobalt text-cream"
                  : "border-line bg-canvas text-muted hover:text-ink",
              )}
            >
              {TECHNIQUE_LABELS[item]}
            </button>
          ))}
        </div>

        {technique === "bordado" && (
          <label className="flex min-h-[44px] items-start gap-3 pt-1 text-xs text-muted sm:min-h-0 sm:gap-2.5">
            <input
              type="checkbox"
              checked={includeDigitizing}
              onChange={(event) => onDigitizingChange(event.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-cobalt sm:h-4 sm:w-4"
            />
            <span>
              Incluir ponchado digital (pago unico de $280 MXN si es tu primera
              vez con este logo).
            </span>
          </label>
        )}
      </div>
    </div>
  );
}
