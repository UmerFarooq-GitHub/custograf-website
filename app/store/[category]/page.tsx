import { notFound } from "next/navigation";
import Container from "@/components/Container";
import ProductCard from "@/components/ProductCard";
import { getCategoryBySlug, getProductsByCategory } from "@/lib/catalog";

type PageProps = {
  params: Promise<{ category: string }>;
};

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;

  const cat = getCategoryBySlug(category);
  if (!cat) return notFound();

  const list = getProductsByCategory(cat.slug);

  return (
    <main className="py-12">
      <Container>
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight">
            {cat.title}
          </h1>
          <p className="mt-3 text-gray-600">{cat.subtitle}</p>
        </div>

        {list.length === 0 ? (
          <div className="mt-10 rounded-2xl border bg-white p-6 text-sm text-gray-600">
            No products added in this category yet.
          </div>
        ) : (
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {list.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        )}
      </Container>
    </main>
  );
}
