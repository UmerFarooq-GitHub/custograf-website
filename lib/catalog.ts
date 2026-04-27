import catalog from "@/data/catalog.json";

export type Category = {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  highlights?: string[];
  isPrimary?: boolean;
};


export type Product = {
  slug: string;
  categorySlug: string;
  title: string;
  shortDesc: string;
  description: string;
  currency: string;
  basePrice: number;
  images: string[];
  variants?: {
    size?: string[];
    thickness?: string[];
    finish?: string[];
  };
};

export const brand = catalog.brand as {
  name: string;
  tagline: string;
  whatsappNumberE164: string;
};

export const categories = catalog.categories as Category[];
export const products = catalog.products as Product[];

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug) || null;
}

export function getProductsByCategory(slug: string) {
  return products.filter((p) => p.categorySlug === slug);
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug) || null;
}

export function formatMoney(currency: string, amount: number) {
  // Simple formatting (avoid Intl issues across runtimes)
  return `${currency} ${amount.toLocaleString()}`;
}

export function buildWhatsAppLink(args: {
  numberE164: string; // "923336774427"
  productTitle: string;
  productSlug: string;
  selections: Record<string, string | undefined>;
  qty: number;
  notes?: string;
}) {
  const { numberE164, productTitle, productSlug, selections, qty, notes } = args;

  const lines: string[] = [];
  lines.push(`Assalam-o-Alaikum, I want to place an order from Custograf:`);
  lines.push(`Product: ${productTitle}`);
  lines.push(`Product Ref: ${productSlug}`);
  lines.push(`Quantity: ${qty}`);

  const variantLines = Object.entries(selections)
    .filter(([, v]) => !!v)
    .map(([k, v]) => `${k}: ${v}`);

  if (variantLines.length) {
    lines.push(`Variants:`);
    for (const v of variantLines) lines.push(`- ${v}`);
  }

  if (notes?.trim()) {
    lines.push(`Notes: ${notes.trim()}`);
  }

  lines.push(`Please confirm price & delivery time.`);

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${numberE164}?text=${text}`;
}
