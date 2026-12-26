import Link from "next/link";
import { assetPath } from "@/lib/asset-path";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-cobalt text-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div className="space-y-3">
          <img
            src={assetPath("/brand/bordo-wordmark-cream.png")}
            alt="Bordo."
            className="h-8 w-auto"
          />
          <p className="max-w-xs text-sm text-cream/75">
            Bordado y estampado textil en Queretaro. Previsualiza tu logo y
            cotiza por volumen sin esperar respuesta.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-cream/80">
          <Link href="/catalogo" className="transition-colors hover:text-cream">
            Catalogo
          </Link>
          <Link
            href="/cotizar/playera-heavyweight"
            className="transition-colors hover:text-cream"
          >
            Cotizador
          </Link>
          <span className="text-cream/60">Queretaro, MX</span>
        </div>
      </div>
    </footer>
  );
}
