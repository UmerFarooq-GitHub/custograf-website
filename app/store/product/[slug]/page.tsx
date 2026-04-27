import { notFound } from "next/navigation";
import ProductPageClient from "@/components/ProductPageClient";
import { getProductBySlug, products } from "@/lib/catalog";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = getProductBySlug(params.slug);
  if (!p) return notFound();

  return <ProductPageClient p={p} />;
}
