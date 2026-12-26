import type { Metadata } from "next";
import { CatalogGrid } from "@/features/catalog/components/catalog-grid";
import { getAllProducts } from "@/features/catalog/utils/catalog.utils";

export const metadata: Metadata = {
  title: "Catalogo | Bordo.",
  description:
    "Explora playeras, hoodies, polos, gorras y tote bags listos para bordado o estampado personalizado.",
};

export default function CatalogoPage() {
  const products = getAllProducts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-14">
      <div className="mb-6 max-w-xl space-y-2 sm:mb-8">
        <p className="text-xs font-semibold tracking-wider text-cobalt uppercase">
          Catalogo
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Prendas listas para personalizar
        </h1>
        <p className="text-sm leading-relaxed text-muted">
          Selecciona un modelo para abrir el previsualizador, subir tu logo y
          calcular el costo total por tallas.
        </p>
      </div>

      <CatalogGrid products={products} />
    </div>
  );
}
