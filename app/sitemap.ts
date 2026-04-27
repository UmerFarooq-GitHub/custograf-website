import { MetadataRoute } from "next";
import { categories, products } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://custograf.com"; // change later

  const staticRoutes = [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/store`, lastModified: new Date() },
  ];

  const catRoutes = categories.map((c) => ({
    url: `${base}/store/${c.slug}`,
    lastModified: new Date(),
  }));

  const productRoutes = products.map((p) => ({
    url: `${base}/store/product/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...catRoutes, ...productRoutes];
}
