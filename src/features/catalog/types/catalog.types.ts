export type GarmentCategory =
  | "playeras"
  | "hoodies"
  | "gorras"
  | "polos"
  | "totes";

export type GarmentSilhouette = "tshirt" | "hoodie" | "cap" | "polo" | "tote";

export type GarmentView = "front" | "back";

export type Technique = "bordado" | "estampado";

export type GarmentSize = "XS" | "S" | "M" | "L" | "XL" | "UNI";

export interface GarmentColor {
  id: string;
  name: string;
  hex: string;
  isDark: boolean;
  mockupImages?: Partial<Record<GarmentView, string>>;
}

export interface PrintZone {
  id: string;
  label: string;
  view: GarmentView;
  x: number;
  y: number;
  width: number;
  height: number;
  maxCm: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: GarmentCategory;
  silhouette: GarmentSilhouette;
  description: string;
  material: string;
  weightLabel: string;
  basePrice: number;
  minOrder: number;
  techniques: Technique[];
  sizes: GarmentSize[];
  colors: GarmentColor[];
  printZones: PrintZone[];
  featured?: boolean;
}
