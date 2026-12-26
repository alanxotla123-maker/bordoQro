import { PRODUCTS } from "../data/products";
import type { GarmentCategory, Product } from "../types/catalog.types";

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((product) => product.featured);
}

export function getProductsByCategory(
  category: GarmentCategory | "todos",
): Product[] {
  if (category === "todos") return PRODUCTS;
  return PRODUCTS.filter((product) => product.category === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}
