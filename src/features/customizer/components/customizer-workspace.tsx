"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Product } from "@/features/catalog/types/catalog.types";
import { QuoteSummaryForm } from "@/features/quote/components/quote-summary-form";
import { SizeSelector } from "@/features/quote/components/size-selector";
import { calculateQuote, TECHNIQUE_LABELS } from "@/features/quote/utils/pricing";
import { cn } from "@/lib/cn";
import { formatMxn } from "@/lib/format";
import { useCustomizerStore } from "../store/customizer.store";
import { DesignControls } from "./design-controls";
import { GarmentControls } from "./garment-controls";

const PreviewCanvas = dynamic(() => import("./preview-canvas"), {
  ssr: false,
  loading: () => (
    <div className="mx-auto flex aspect-[520/600] w-full max-w-[520px] items-center justify-center bg-surface text-xs text-muted">
      Cargando previsualizador...
    </div>
  ),
});

type MobileTab = "prenda" | "diseno" | "tallas" | "cotizar";

const MOBILE_TABS: Array<{ id: MobileTab; label: string }> = [
  { id: "prenda", label: "Prenda" },
  { id: "diseno", label: "Diseno" },
  { id: "tallas", label: "Tallas" },
  { id: "cotizar", label: "Cotizar" },
];

interface CustomizerWorkspaceProps {
  product: Product;
}

export function CustomizerWorkspace({ product }: CustomizerWorkspaceProps) {
  const exportFnRef = useRef<(() => string | null) | null>(null);
  const blobUrlRef = useRef<string | null>(null);
  const [mobileTab, setMobileTab] = useState<MobileTab>("prenda");
  const [isCompactViewport, setIsCompactViewport] = useState(false);

  const {
    productSlug,
    colorId,
    view,
    placementId,
    technique,
    includeDigitizing,
    sizeQuantities,
    designUrl,
    designName,
    designTransform,
    showGuide,
    initFromProduct,
    setColorId,
    setView,
    setPlacementId,
    setTechnique,
    setIncludeDigitizing,
    setSizeQuantity,
    setDesign,
    updateTransform,
    resetTransform,
    toggleGuide,
  } = useCustomizerStore();

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1023px)");
    const sync = () => setIsCompactViewport(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (productSlug !== product.slug) {
      initFromProduct(product);
    }
  }, [initFromProduct, product, productSlug]);

  useEffect(() => {
    return () => {
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
      }
    };
  }, []);

  const activeColor =
    product.colors.find((c) => c.id === colorId) ?? product.colors[0];
  const activeZone =
    product.printZones.find((z) => z.id === placementId) ??
    product.printZones[0];

  const pricing = useMemo(
    () =>
      calculateQuote({
        product,
        technique,
        placementId: activeZone.id,
        scaleFactor: designTransform.scale,
        includeDigitizing,
        sizeQuantities,
      }),
    [
      activeZone.id,
      designTransform.scale,
      includeDigitizing,
      product,
      sizeQuantities,
      technique,
    ],
  );

  const handleExportReady = useCallback(
    (fn: (() => string | null) | null) => {
      exportFnRef.current = fn;
    },
    [],
  );

  function handleFileSelect(file: File) {
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    blobUrlRef.current = url;
    setDesign(url, file.name);
  }

  function handleUseSample(sampleUrl: string, label: string) {
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
    }
    setDesign(sampleUrl, label);
  }

  function handleClearDesign() {
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
    }
    setDesign(null, null);
  }

  function handleDownloadMockup() {
    const dataUrl = exportFnRef.current?.();
    if (!dataUrl) return;
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `bordo-${product.slug}-${activeColor.id}.png`;
    link.click();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 pb-24 sm:px-8 sm:py-10 lg:pb-12">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
        <div className="space-y-1">
          <Link
            href="/catalogo"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs text-muted transition-colors hover:text-ink sm:min-h-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver al catalogo
          </Link>
          <h1 className="text-xl font-semibold tracking-tight text-ink sm:text-3xl">
            {product.name}
          </h1>
          <p className="text-xs text-muted sm:text-sm">
            {product.material} · {product.weightLabel} · {activeZone.label} ({activeZone.maxCm})
          </p>
        </div>

        <span className="border border-line bg-surface px-2.5 py-1 text-[11px] font-medium text-ink sm:px-3 sm:py-1.5 sm:text-xs">
          {TECHNIQUE_LABELS[technique]}
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_380px] lg:items-start lg:gap-8">
        <div className="sticky top-14 z-20 border border-line bg-surface p-2.5 sm:top-16 sm:p-6 lg:top-24 lg:p-8">
          <PreviewCanvas
            product={product}
            color={activeColor}
            view={view}
            zone={activeZone}
            technique={technique}
            designUrl={designUrl}
            transform={designTransform}
            showGuide={showGuide}
            maxHeight={isCompactViewport ? 310 : undefined}
            onOffsetChange={(offsetX, offsetY) =>
              updateTransform({ offsetX, offsetY })
            }
            onExportReady={handleExportReady}
          />
          <div className="mt-2 flex items-center justify-between text-[11px] text-muted sm:mt-4 sm:text-xs">
            <span>
              {activeColor.name} · {view === "front" ? "Frente" : "Espalda"}
            </span>
            <span>Area max. {activeZone.maxCm}</span>
          </div>
        </div>

        <div className="border border-line bg-canvas lg:space-y-6 lg:p-6">
          <div
            className="grid grid-cols-4 border-b border-line bg-canvas lg:hidden"
            role="tablist"
            aria-label="Secciones del personalizador"
          >
            {MOBILE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={mobileTab === tab.id}
                onClick={() => setMobileTab(tab.id)}
                className={cn(
                  "h-11 border-b-2 text-xs font-medium transition-colors",
                  mobileTab === tab.id
                    ? "border-cobalt text-cobalt"
                    : "border-transparent text-muted hover:text-ink",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-4 sm:p-5 lg:space-y-6 lg:p-0">
            <div className={cn(mobileTab === "prenda" ? "block" : "hidden lg:block")}>
              <GarmentControls
                product={product}
                colorId={activeColor.id}
                view={view}
                placementId={activeZone.id}
                technique={technique}
                includeDigitizing={includeDigitizing}
                onColorChange={setColorId}
                onViewChange={(nextView) => setView(nextView, product)}
                onPlacementChange={(nextZone) => setPlacementId(nextZone, product)}
                onTechniqueChange={setTechnique}
                onDigitizingChange={setIncludeDigitizing}
              />
            </div>

            <div className={cn(mobileTab === "diseno" ? "block" : "hidden lg:block")}>
              <DesignControls
                designName={designName}
                hasDesign={Boolean(designUrl)}
                isDarkGarment={activeColor.isDark}
                transform={designTransform}
                showGuide={showGuide}
                onFileSelect={handleFileSelect}
                onUseSample={handleUseSample}
                onClearDesign={handleClearDesign}
                onTransformChange={updateTransform}
                onResetTransform={resetTransform}
                onToggleGuide={toggleGuide}
              />
            </div>

            <div className={cn(mobileTab === "tallas" ? "block" : "hidden lg:block")}>
              <SizeSelector
                sizes={product.sizes}
                minOrder={product.minOrder}
                quantities={sizeQuantities}
                totalUnits={pricing.totalUnits}
                discountRate={pricing.volumeDiscountRate}
                belowMinimum={pricing.belowMinimum}
                onChange={setSizeQuantity}
              />
            </div>

            <div className={cn(mobileTab === "cotizar" ? "block" : "hidden lg:block")}>
              <QuoteSummaryForm
                product={product}
                color={activeColor}
                zone={activeZone}
                technique={technique}
                scaleFactor={designTransform.scale}
                includeDigitizing={includeDigitizing}
                sizeQuantities={sizeQuantities}
                designName={designName}
                pricing={pricing}
                onDownloadMockup={handleDownloadMockup}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-canvas/95 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-sm lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div>
            <p className="text-[11px] text-muted">
              Estimado ({pricing.totalUnits} pzs)
            </p>
            <p className="text-base font-semibold leading-tight text-cobalt">
              {formatMxn(pricing.estimatedTotal)}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              mobileTab === "cotizar"
                ? handleDownloadMockup()
                : setMobileTab("cotizar")
            }
            className="h-11 bg-cobalt px-5 text-sm font-medium text-cream transition-colors hover:bg-cobalt-dark"
          >
            {mobileTab === "cotizar" ? "Descargar PNG" : "Ir a cotizar"}
          </button>
        </div>
      </div>
    </div>
  );
}
