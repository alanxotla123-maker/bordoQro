"use client";

import { CheckCircle2, Download, MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { formatMxn } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type {
  GarmentColor,
  PrintZone,
  Product,
  Technique,
} from "@/features/catalog/types/catalog.types";
import {
  quoteRequestSchema,
  type SizeQuantities,
} from "../schemas/quote.schema";
import { submitQuote, type QuoteApiResponse } from "../services/quote.service";
import {
  formatSizeSummary,
  TECHNIQUE_LABELS,
  type PricingBreakdown,
} from "../utils/pricing";

interface QuoteSummaryFormProps {
  product: Product;
  color: GarmentColor;
  zone: PrintZone;
  technique: Technique;
  scaleFactor: number;
  includeDigitizing: boolean;
  sizeQuantities: SizeQuantities;
  designName: string | null;
  pricing: PricingBreakdown;
  onDownloadMockup: () => void;
}

export function QuoteSummaryForm({
  product,
  color,
  zone,
  technique,
  scaleFactor,
  includeDigitizing,
  sizeQuantities,
  designName,
  pricing,
  onDownloadMockup,
}: QuoteSummaryFormProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<QuoteApiResponse | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const payload = {
      productSlug: product.slug,
      colorId: color.id,
      technique,
      placementId: zone.id,
      scaleFactor,
      includeDigitizing,
      sizeQuantities,
      hasCustomDesign: Boolean(designName),
      designFileName: designName ?? undefined,
      customerName,
      customerContact,
      notes: notes || undefined,
    };

    const validation = quoteRequestSchema.safeParse(payload);
    if (!validation.success) {
      const firstIssue = validation.error.issues[0];
      setError(firstIssue?.message ?? "Revisa los campos del formulario.");
      return;
    }

    if (pricing.totalUnits <= 0) {
      setError("Indica al menos una pieza para cotizar.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitQuote(validation.data);
      setResult(response);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo generar tu cotizacion.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappUrl = result
    ? buildWhatsAppUrl({
        folio: result.folio,
        customerName,
        productName: product.name,
        colorName: color.name,
        techniqueLabel: TECHNIQUE_LABELS[technique],
        placementLabel: zone.label,
        sizeSummary: formatSizeSummary(product.sizes, sizeQuantities),
        totalUnits: result.pricing.totalUnits,
        estimatedTotal: result.pricing.estimatedTotal,
        hasCustomDesign: Boolean(designName),
        notes,
      })
    : "";

  return (
    <div className="space-y-5">
      <div className="space-y-2 border border-line bg-surface p-4 text-sm">
        <div className="flex justify-between text-muted">
          <span>Prenda ({pricing.totalUnits} pzs)</span>
          <span className="text-ink">
            {formatMxn(pricing.discountedGarmentUnit)} c/u
          </span>
        </div>
        <div className="flex justify-between text-muted">
          <span>{TECHNIQUE_LABELS[technique]}</span>
          <span className="text-ink">
            {formatMxn(pricing.techniqueUnitPrice)} c/u
          </span>
        </div>
        {pricing.digitizingFee > 0 && (
          <div className="flex justify-between text-muted">
            <span>Ponchado digital (unico)</span>
            <span className="text-ink">{formatMxn(pricing.digitizingFee)}</span>
          </div>
        )}
        <div className="flex items-baseline justify-between border-t border-line pt-2.5">
          <span className="font-medium text-ink">Total estimado</span>
          <span className="text-lg font-semibold text-cobalt">
            {formatMxn(pricing.estimatedTotal)}
          </span>
        </div>
      </div>

      {result ? (
        <div className="space-y-4 border border-cobalt/30 bg-cobalt/5 p-5">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-ink">
                Cotizacion lista · {result.folio}
              </p>
              <p className="text-xs text-muted">
                Descarga tu mockup y abre WhatsApp para enviarnos tu logo y
                confirmar tiempos de entrega.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 bg-cobalt px-5 text-sm font-medium text-cream transition-colors hover:bg-cobalt-dark"
            >
              <MessageCircle className="h-4 w-4" />
              Enviar por WhatsApp
            </a>
            <Button variant="secondary" onClick={onDownloadMockup}>
              <Download className="h-4 w-4" />
              Descargar mockup PNG
            </Button>
            <button
              type="button"
              onClick={() => setResult(null)}
              className="pt-1 text-xs text-muted hover:text-ink"
            >
              Editar cotizacion
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          <input
            type="text"
            value={customerName}
            onChange={(event) => setCustomerName(event.target.value)}
            placeholder="Tu nombre o marca"
            className="h-11 w-full border border-line bg-canvas px-3 text-base text-ink outline-none placeholder:text-muted/70 focus:border-cobalt sm:h-10 sm:text-sm"
          />
          <input
            type="text"
            value={customerContact}
            onChange={(event) => setCustomerContact(event.target.value)}
            placeholder="WhatsApp o correo"
            className="h-11 w-full border border-line bg-canvas px-3 text-base text-ink outline-none placeholder:text-muted/70 focus:border-cobalt sm:h-10 sm:text-sm"
          />
          <textarea
            rows={2}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Fecha estimada, tonos de hilo o notas (opcional)"
            className="w-full resize-none border border-line bg-canvas p-3 text-base text-ink outline-none placeholder:text-muted/70 focus:border-cobalt sm:text-sm"
          />

          {error && <p className="text-xs font-medium text-red-700">{error}</p>}

          <div className="flex flex-col gap-2 pt-1">
            <Button type="submit" size="lg" disabled={submitting}>
              {submitting ? "Calculando..." : "Generar cotizacion"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={onDownloadMockup}
            >
              <Download className="h-4 w-4" />
              Descargar vista previa PNG
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
