import { create } from "zustand";
import type {
  GarmentSize,
  GarmentView,
  Product,
  Technique,
} from "@/features/catalog/types/catalog.types";
import type { SizeQuantities } from "@/features/quote/schemas/quote.schema";

export interface DesignTransform {
  offsetX: number;
  offsetY: number;
  scale: number;
  rotation: number;
}

interface CustomizerState {
  productSlug: string;
  colorId: string;
  view: GarmentView;
  placementId: string;
  technique: Technique;
  includeDigitizing: boolean;
  sizeQuantities: SizeQuantities;
  designUrl: string | null;
  designName: string | null;
  designTransform: DesignTransform;
  showGuide: boolean;
  initFromProduct: (product: Product) => void;
  setColorId: (colorId: string) => void;
  setView: (view: GarmentView, product: Product) => void;
  setPlacementId: (placementId: string, product: Product) => void;
  setTechnique: (technique: Technique) => void;
  setIncludeDigitizing: (include: boolean) => void;
  setSizeQuantity: (size: GarmentSize, quantity: number) => void;
  setDesign: (url: string | null, name: string | null) => void;
  updateTransform: (patch: Partial<DesignTransform>) => void;
  resetTransform: () => void;
  toggleGuide: () => void;
}

const DEFAULT_TRANSFORM: DesignTransform = {
  offsetX: 0,
  offsetY: 0,
  scale: 0.72,
  rotation: 0,
};

function createInitialQuantities(product: Product): SizeQuantities {
  const quantities: SizeQuantities = {
    XS: 0,
    S: 0,
    M: 0,
    L: 0,
    XL: 0,
    UNI: 0,
  };

  if (product.sizes.includes("UNI")) {
    quantities.UNI = product.minOrder;
  } else {
    const mid = Math.ceil(product.minOrder / 3);
    quantities.S = Math.max(1, Math.floor(product.minOrder / 3));
    quantities.M = mid;
    quantities.L = Math.max(1, product.minOrder - quantities.S - quantities.M);
  }

  return quantities;
}

export const useCustomizerStore = create<CustomizerState>((set) => ({
  productSlug: "",
  colorId: "",
  view: "front",
  placementId: "",
  technique: "bordado",
  includeDigitizing: true,
  sizeQuantities: { XS: 0, S: 0, M: 0, L: 0, XL: 0, UNI: 0 },
  designUrl: null,
  designName: null,
  designTransform: DEFAULT_TRANSFORM,
  showGuide: true,

  initFromProduct: (product) =>
    set({
      productSlug: product.slug,
      colorId: product.colors[0]?.id ?? "",
      view: "front",
      placementId: product.printZones[0]?.id ?? "",
      technique: product.techniques[0] ?? "bordado",
      includeDigitizing: true,
      sizeQuantities: createInitialQuantities(product),
      designTransform: DEFAULT_TRANSFORM,
      showGuide: true,
    }),

  setColorId: (colorId) => set({ colorId }),

  setView: (view, product) =>
    set((state) => {
      const currentZone = product.printZones.find(
        (z) => z.id === state.placementId,
      );
      if (currentZone?.view === view) return { view };
      const matchingZone = product.printZones.find((z) => z.view === view);
      return {
        view,
        placementId: matchingZone?.id ?? state.placementId,
        designTransform: DEFAULT_TRANSFORM,
      };
    }),

  setPlacementId: (placementId, product) =>
    set(() => {
      const zone = product.printZones.find((z) => z.id === placementId);
      return {
        placementId,
        view: zone?.view ?? "front",
        designTransform: DEFAULT_TRANSFORM,
      };
    }),

  setTechnique: (technique) => set({ technique }),
  setIncludeDigitizing: (includeDigitizing) => set({ includeDigitizing }),

  setSizeQuantity: (size, quantity) =>
    set((state) => ({
      sizeQuantities: {
        ...state.sizeQuantities,
        [size]: Math.max(0, Math.min(5000, Math.floor(quantity || 0))),
      },
    })),

  setDesign: (designUrl, designName) =>
    set({
      designUrl,
      designName,
      designTransform: DEFAULT_TRANSFORM,
    }),

  updateTransform: (patch) =>
    set((state) => ({
      designTransform: { ...state.designTransform, ...patch },
    })),

  resetTransform: () => set({ designTransform: DEFAULT_TRANSFORM }),
  toggleGuide: () => set((state) => ({ showGuide: !state.showGuide })),
}));
