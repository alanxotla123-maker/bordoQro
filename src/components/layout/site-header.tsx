import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { assetPath } from "@/lib/asset-path";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full max-w-full overflow-x-clip border-b border-line bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:h-16 sm:gap-4 sm:px-8">
        <Link
          href="/"
          className="flex min-h-[44px] shrink-0 items-center"
          aria-label="Bordo inicio"
        >
          <img
            src={assetPath("/brand/bordo-wordmark-blue.png")}
            alt="Bordo."
            className="h-5 w-auto sm:h-6"
          />
        </Link>

        <nav className="flex items-center gap-2.5 text-xs sm:gap-6 sm:text-sm">
          <Link
            href="/catalogo"
            className="inline-flex min-h-[44px] items-center px-1 text-muted transition-colors hover:text-ink"
          >
            Catalogo
          </Link>
          <Link
            href="/trabajos"
            className="inline-flex min-h-[44px] items-center px-1 text-muted transition-colors hover:text-ink"
          >
            Trabajos
          </Link>
          <Link
            href="/cotizar/playera-heavyweight"
            className={buttonClasses({
              size: "sm",
              className: "h-9 whitespace-nowrap px-3 text-xs sm:px-3.5 sm:text-sm",
            })}
          >
            <span className="sm:hidden">Cotizar</span>
            <span className="hidden sm:inline">Cotizar prenda</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
