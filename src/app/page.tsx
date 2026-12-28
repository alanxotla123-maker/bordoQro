import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { ProductCard } from "@/features/catalog/components/product-card";
import { getFeaturedProducts } from "@/features/catalog/utils/catalog.utils";
import { PORTFOLIO_ITEMS } from "@/features/portfolio/data/portfolio";
import { assetPath } from "@/lib/asset-path";
import { mediaUrl } from "@/lib/media-storage";

const STEPS = [
  {
    number: "01",
    title: "Elige prenda y color",
    description:
      "Playeras heavyweight, hoodies, polos, gorras y tote bags con precios base claros por volumen.",
  },
  {
    number: "02",
    title: "Sube y ajusta tu logo",
    description:
      "Acomoda tu archivo sobre el area real de impresion, cambia entre bordado o estampado y mueve la escala.",
  },
  {
    number: "03",
    title: "Cotiza al momento",
    description:
      "Obtienes el desglose unitario, descargas tu vista previa PNG y envias el folio directo por WhatsApp.",
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <div>
      <section className="overflow-x-clip border-b border-line">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:gap-10 sm:px-8 sm:py-14 lg:grid-cols-2 lg:items-center lg:gap-14 lg:py-20">
          <div className="min-w-0 space-y-5 sm:space-y-6">
            <img
              src={assetPath("/brand/bordo-wordmark-blue.png")}
              alt="Bordo."
              className="h-10 w-auto sm:h-14"
            />
            <h1 className="text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
              Bordado y estampado sobre prenda, listo para cotizar.
            </h1>
            <p className="max-w-lg text-sm leading-relaxed text-muted sm:text-base">
              Sube tu logo, prueba como queda en frente o espalda y calcula tu
              pedido desde 6 piezas antes de escribirnos.
            </p>
            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:gap-3">
              <Link
                href="/cotizar/playera-heavyweight"
                className={buttonClasses({
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                Probar previsualizador
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/catalogo"
                className={buttonClasses({
                  variant: "secondary",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                Ver catalogo
              </Link>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-xs text-muted sm:gap-x-6 sm:pt-5">
              <span>Pedidos desde 6 piezas</span>
              <span>Bordado y DTF</span>
              <span>Produccion en Queretaro</span>
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_0.42fr] sm:gap-4">
            <div className="relative aspect-square w-full overflow-hidden border border-line bg-surface">
              <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6">
                <div className="relative h-full w-full">
                  <img
                    src={assetPath("/mockups/playera-heavyweight/azul-bordo-front.webp")}
                    alt="Playera Azul Bordo"
                    className="h-full w-full object-contain drop-shadow-[0_14px_22px_rgba(17,19,26,0.16)]"
                  />
                  <img
                    src={assetPath("/brand/bordo-wordmark-cream.png")}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[35%] left-[53%] w-[14%] opacity-95"
                  />
                </div>
              </div>
            </div>
            <div className="flex min-w-0 flex-row items-center justify-between gap-4 bg-cobalt p-4 text-cream sm:flex-col sm:items-stretch sm:justify-between sm:p-5">
              <img
                src={assetPath("/brand/bordo-wordmark-cream.png")}
                alt="Bordo."
                className="h-6 w-auto shrink-0 self-center sm:h-7 sm:self-start"
              />
              <div className="space-y-0.5 text-right sm:space-y-1 sm:pt-8 sm:text-left">
                <p className="text-[11px] tracking-wider text-cream/70 uppercase sm:text-xs">
                  Estudio textil
                </p>
                <p className="text-xs font-medium leading-snug sm:text-sm">
                  Vista previa real en frente y espalda.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold tracking-wider text-cobalt uppercase">
              Prendas base
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Catalogo principal
            </h2>
          </div>
          <Link
            href="/catalogo"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-cobalt hover:text-cobalt-dark"
          >
            Ver todas las prendas
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wider text-cobalt uppercase">
                Portafolio
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Trabajos realizados
              </h2>
            </div>
            <Link
              href="/trabajos"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-cobalt hover:text-cobalt-dark"
            >
              Ver galeria completa
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {PORTFOLIO_ITEMS.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                href="/trabajos"
                aria-label={item.title}
                className="group relative block aspect-[4/5] w-full overflow-hidden border border-line bg-canvas"
              >
                <img
                  src={mediaUrl(item.key)}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-cobalt text-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mb-12 max-w-lg space-y-2">
            <p className="text-xs font-semibold tracking-wider text-cream/70 uppercase">
              Proceso simple
            </p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              De tu archivo a tu cotizacion en tres pasos.
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="space-y-3 border-t border-cream/25 pt-5"
              >
                <span className="text-xs font-semibold tracking-wider text-cream/70">
                  {step.number}
                </span>
                <h3 className="text-lg font-medium">{step.title}</h3>
                <p className="text-sm leading-relaxed text-cream/75">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
