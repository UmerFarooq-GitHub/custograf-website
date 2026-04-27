import Link from "next/link";
import Container from "@/components/Container";
import { categories } from "@/lib/catalog";

export default function StoreIndex() {
  return (
    <main className="py-12">
      <Container>
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight">Store</h1>
          <p className="mt-3 text-gray-600">
            Browse categories. Orders are placed via WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/store/${c.slug}`}
              className="rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="text-xs font-semibold tracking-widest text-gray-500">
                CATEGORY
              </div>
              <div className="mt-2 text-lg font-semibold">{c.title}</div>
              <div className="mt-2 text-sm text-gray-600">{c.subtitle}</div>
              <div className="mt-6 text-sm font-medium underline underline-offset-4">
                View products
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
}
