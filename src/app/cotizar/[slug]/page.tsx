import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllProducts,
  getProductBySlug,
} from "@/features/catalog/utils/catalog.utils";
import { CustomizerWorkspace } from "@/features/customizer/components/customizer-workspace";

interface CotizarPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: CotizarPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Prenda no encontrada | Bordo." };
  }
  return {
    title: `Cotizar ${product.name} | Bordo.`,
    description: product.description,
  };
}

export default async function CotizarPage({ params }: CotizarPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <CustomizerWorkspace product={product} />;
}
