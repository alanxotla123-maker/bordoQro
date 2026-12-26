import { formatMxn } from "./format";

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "524420000000";

export interface WhatsAppQuoteSummary {
  folio: string;
  customerName: string;
  productName: string;
  colorName: string;
  techniqueLabel: string;
  placementLabel: string;
  sizeSummary: string;
  totalUnits: number;
  estimatedTotal: number;
  hasCustomDesign: boolean;
  notes?: string;
}

export function buildWhatsAppUrl(summary: WhatsAppQuoteSummary): string {
  const lines = [
    `Hola Bordo, quiero confirmar mi cotizacion.`,
    `Folio: ${summary.folio}`,
    `Cliente: ${summary.customerName}`,
    `Prenda: ${summary.productName} (${summary.colorName})`,
    `Tecnica: ${summary.techniqueLabel}`,
    `Ubicacion: ${summary.placementLabel}`,
    `Tallas: ${summary.sizeSummary}`,
    `Cantidad total: ${summary.totalUnits} pzs`,
    `Estimado: ${formatMxn(summary.estimatedTotal)} MXN`,
    summary.hasCustomDesign
      ? `Adjunto mi logo y el mockup descargado.`
      : `Aun no cargo mi archivo final, necesito apoyo.`,
  ];

  if (summary.notes?.trim()) {
    lines.push(`Notas: ${summary.notes.trim()}`);
  }

  const encoded = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}
