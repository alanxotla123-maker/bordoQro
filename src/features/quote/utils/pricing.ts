import type {
  GarmentSize,
  Product,
  Technique,
} from "@/features/catalog/types/catalog.types";
import type { SizeQuantities } from "../schemas/quote.schema";

export interface PricingBreakdown {
  totalUnits: number;
  baseUnitPrice: number;
  volumeDiscountRate: number;
  discountedGarmentUnit: number;
  techniqueUnitPrice: number;
  unitTotal: number;
  subtotal: number;
  digitizingFee: number;
  estimatedTotal: number;
  belowMinimum: boolean;
}

export const TECHNIQUE_LABELS: Record<Technique, string> = {
  bordado: "Bordado",
  estampado: "Estampado DTF",
};

const DIGITIZING_FEE = 280;

export function getVolumeDiscountRate(units: number): number {
  if (units >= 100) return 0.22;
  if (units >= 50) return 0.16;
  if (units >= 25) return 0.1;
  if (units >= 12) return 0.05;
  return 0;
}

export function sumSizeQuantities(
  quantities: Partial<SizeQuantities>,
): number {
  return Object.values(quantities).reduce<number>(
    (sum, value) => sum + (value ?? 0),
    0,
  );
}

export function formatSizeSummary(
  sizes: GarmentSize[],
  quantities: SizeQuantities,
): string {
  const parts = sizes
    .filter((size) => (quantities[size] ?? 0) > 0)
    .map((size) => `${size}:${quantities[size]}`);
  return parts.length > 0 ? parts.join(" · ") : "Sin definir";
}

function getTechniqueUnitCost(
  technique: Technique,
  placementArea: number,
  scaleFactor: number,
  units: number,
): number {
  const effectiveArea = placementArea * Math.max(scaleFactor, 0.4);
  const sizeTier =
    effectiveArea > 20000 ? 1.45 : effectiveArea > 10000 ? 1.18 : 1;

  const baseCost = technique === "bordado" ? 68 : 54;
  const volumeFactor = units >= 50 ? 0.8 : units >= 24 ? 0.88 : 1;

  return Math.round(baseCost * sizeTier * volumeFactor);
}

export function calculateQuote(params: {
  product: Product;
  technique: Technique;
  placementId: string;
  scaleFactor: number;
  includeDigitizing: boolean;
  sizeQuantities: SizeQuantities;
}): PricingBreakdown {
  const {
    product,
    technique,
    placementId,
    scaleFactor,
    includeDigitizing,
    sizeQuantities,
  } = params;

  const totalUnits = sumSizeQuantities(sizeQuantities);
  const zone =
    product.printZones.find((item) => item.id === placementId) ??
    product.printZones[0];
  const placementArea = zone ? zone.width * zone.height : 7000;

  const volumeDiscountRate = getVolumeDiscountRate(totalUnits);
  const discountedGarmentUnit = Math.round(
    product.basePrice * (1 - volumeDiscountRate),
  );
  const techniqueUnitPrice = getTechniqueUnitCost(
    technique,
    placementArea,
    scaleFactor,
    totalUnits,
  );
  const unitTotal = discountedGarmentUnit + techniqueUnitPrice;
  const subtotal = unitTotal * totalUnits;

  const digitizingFee =
    technique === "bordado" && includeDigitizing && totalUnits > 0
      ? DIGITIZING_FEE
      : 0;

  return {
    totalUnits,
    baseUnitPrice: product.basePrice,
    volumeDiscountRate,
    discountedGarmentUnit,
    techniqueUnitPrice,
    unitTotal,
    subtotal,
    digitizingFee,
    estimatedTotal: subtotal + digitizingFee,
    belowMinimum: totalUnits > 0 && totalUnits < product.minOrder,
  };
}
