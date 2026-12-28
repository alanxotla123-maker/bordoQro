import type { Metadata } from "next";
import { PortfolioGallery } from "@/features/portfolio/components/portfolio-gallery";
import { PORTFOLIO_ITEMS } from "@/features/portfolio/data/portfolio";

export const metadata: Metadata = {
  title: "Trabajos realizados | Bordo.",
  description:
    "Galeria de bordados, gorras, hoodies, parches y uniformes terminados en Queretaro.",
};

export default function TrabajosPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-14">
      <div className="mb-6 max-w-xl space-y-2 sm:mb-8">
        <p className="text-xs font-semibold tracking-wider text-cobalt uppercase">
          Portafolio
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Trabajos realizados
        </h1>
        <p className="text-sm leading-relaxed text-muted">
          Algunas gorras, hoodies, uniformes y parches bordados recientemente en
          el taller. Toca cualquier foto para ampliarla.
        </p>
      </div>

      <PortfolioGallery items={PORTFOLIO_ITEMS} />
    </div>
  );
}
