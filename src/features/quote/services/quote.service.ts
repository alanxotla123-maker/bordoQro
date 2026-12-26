import { getProductBySlug } from "@/features/catalog/utils/catalog.utils";
import { generateFolio } from "@/lib/format";
import type { QuoteRequestInput } from "../schemas/quote.schema";
import { calculateQuote, type PricingBreakdown } from "../utils/pricing";

export interface QuoteApiResponse {
  folio: string;
  receivedAt: string;
  pricing: PricingBreakdown;
  whatsappMessageReady: boolean;
}

export async function submitQuote(
  payload: QuoteRequestInput,
): Promise<QuoteApiResponse> {
  const product = getProductBySlug(payload.productSlug);
  if (!product) {
    throw new Error("Producto no encontrado.");
  }

  const pricing = calculateQuote({
    product,
    technique: payload.technique,
    placementId: payload.placementId,
    scaleFactor: payload.scaleFactor,
    includeDigitizing: payload.includeDigitizing,
    sizeQuantities: payload.sizeQuantities,
  });

  if (pricing.totalUnits <= 0) {
    throw new Error("Indica al menos una pieza para cotizar.");
  }

  return {
    folio: generateFolio(),
    receivedAt: new Date().toISOString(),
    pricing,
    whatsappMessageReady: true,
  };
}
