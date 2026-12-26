"use client";

import { Eye, EyeOff, RotateCcw, Trash2, Upload } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { assetPath } from "@/lib/asset-path";
import type { DesignTransform } from "../store/customizer.store";

interface DesignControlsProps {
  designName: string | null;
  hasDesign: boolean;
  isDarkGarment: boolean;
  transform: DesignTransform;
  showGuide: boolean;
  onFileSelect: (file: File) => void;
  onUseSample: (sampleUrl: string, label: string) => void;
  onClearDesign: () => void;
  onTransformChange: (patch: Partial<DesignTransform>) => void;
  onResetTransform: () => void;
  onToggleGuide: () => void;
}

const ACCEPTED_TYPES = "image/png,image/jpeg,image/svg+xml,image/webp";

export function DesignControls({
  designName,
  hasDesign,
  isDarkGarment,
  transform,
  showGuide,
  onFileSelect,
  onUseSample,
  onClearDesign,
  onTransformChange,
  onResetTransform,
  onToggleGuide,
}: DesignControlsProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const sampleUrl = assetPath(
    isDarkGarment
      ? "/brand/bordo-wordmark-cream.png"
      : "/brand/bordo-wordmark-blue.png",
  );

  return (
    <div className="space-y-4 lg:border-b lg:border-line lg:pb-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold tracking-wider text-ink uppercase">
          Tu diseno
        </h3>
        <button
          type="button"
          onClick={onToggleGuide}
          className="inline-flex min-h-[36px] items-center gap-1.5 px-1 text-xs text-muted transition-colors hover:text-ink sm:min-h-0"
        >
          {showGuide ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          {showGuide ? "Ocultar guia" : "Mostrar guia"}
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES}
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onFileSelect(file);
          event.target.value = "";
        }}
      />

      <div className="flex flex-wrap gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => inputRef.current?.click()}
          className="h-11 sm:h-9"
        >
          <Upload className="h-3.5 w-3.5" />
          {hasDesign ? "Cambiar archivo" : "Subir logo"}
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => onUseSample(sampleUrl, "logo-bordo-muestra.png")}
          className="h-11 text-cobalt hover:text-cobalt-dark sm:h-9"
        >
          Probar con logo Bordo.
        </Button>

        {hasDesign && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearDesign}
            aria-label="Quitar diseno"
            className="h-11 w-11 px-0 text-muted hover:text-ink sm:h-9 sm:w-auto sm:px-3.5"
          >
            <Trash2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
          </Button>
        )}
      </div>

      <p className="text-xs text-muted">
        {designName
          ? `Archivo activo: ${designName}. Arrastralo sobre la prenda para acomodarlo.`
          : "Acepta PNG transparente, SVG, JPG o WebP."}
      </p>

      {hasDesign && (
        <div className="space-y-4 pt-1 sm:space-y-3">
          <label className="block space-y-2 sm:space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted">Escala</span>
              <span className="font-medium text-ink">
                {Math.round(transform.scale * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0.3}
              max={1}
              step={0.02}
              value={transform.scale}
              onChange={(event) =>
                onTransformChange({ scale: Number(event.target.value) })
              }
              className="touch-slider h-2 w-full accent-cobalt sm:h-1.5"
            />
          </label>

          <label className="block space-y-2 sm:space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted">Rotacion</span>
              <span className="font-medium text-ink">
                {transform.rotation} deg
              </span>
            </div>
            <input
              type="range"
              min={-45}
              max={45}
              step={1}
              value={transform.rotation}
              onChange={(event) =>
                onTransformChange({ rotation: Number(event.target.value) })
              }
              className="touch-slider h-2 w-full accent-cobalt sm:h-1.5"
            />
          </label>

          <button
            type="button"
            onClick={onResetTransform}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs text-muted transition-colors hover:text-ink sm:min-h-0"
          >
            <RotateCcw className="h-3 w-3" />
            Centrar y restablecer
          </button>
        </div>
      )}
    </div>
  );
}
