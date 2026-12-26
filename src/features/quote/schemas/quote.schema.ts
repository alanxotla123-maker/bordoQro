import { z } from "zod";

export const sizeQuantitiesSchema = z.object({
  XS: z.number().int().min(0).max(5000).default(0),
  S: z.number().int().min(0).max(5000).default(0),
  M: z.number().int().min(0).max(5000).default(0),
  L: z.number().int().min(0).max(5000).default(0),
  XL: z.number().int().min(0).max(5000).default(0),
  UNI: z.number().int().min(0).max(5000).default(0),
});

export const quoteRequestSchema = z.object({
  productSlug: z.string().min(1),
  colorId: z.string().min(1),
  technique: z.enum(["bordado", "estampado"]),
  placementId: z.string().min(1),
  scaleFactor: z.number().min(0.25).max(1.2),
  includeDigitizing: z.boolean(),
  sizeQuantities: sizeQuantitiesSchema,
  hasCustomDesign: z.boolean(),
  designFileName: z.string().max(160).optional(),
  customerName: z.string().trim().min(2, "Escribe tu nombre."),
  customerContact: z
    .string()
    .trim()
    .min(7, "Agrega un correo o numero de contacto."),
  notes: z.string().max(500).optional(),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
export type SizeQuantities = z.infer<typeof sizeQuantitiesSchema>;
