import Link from "next/link";
import Image from "next/image";
import Container from "@/components/Container";
import { brand, categories } from "@/lib/catalog";

export default function Footer() {
  const year = new Date().getFullYear();
  const topCats = categories.slice(0, 6);

  const waLink = `https://wa.me/${brand.whatsappNumberE164}?text=${encodeURIComponent(
    "Assalam-o-Alaikum, I want to place an order from Custograf.\n\nCategory:\nProduct:\nQuantity:\nNotes:"
  )}`;

  return (
    <footer className="relative w-full bg-[#0F1117] text-neutral-300">
      {/* top accent line */}
      <div
        className="h-1 w-full"
        style={{
          background:
            "linear-gradient(90deg, #8B1740, #171423, #8B1740)",
        }}
      />

      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="relative h-12 w-44">
              <Image
                src="/brand/White Trnsptnt_Custograf Logo.png"
                alt="Custograf"
                fill
                className="object-contain"
              />
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-400">
              Premium customized printing, packaging, signage, merchandise,
              awards, and acrylic laser-cut products — order directly on WhatsApp.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                style={{ backgroundColor: "#8B1740" }}
              >
                WhatsApp Now
              </a>

              <Link
                href="/store"
                className="inline-flex items-center justify-center rounded-xl border border-neutral-700 bg-transparent px-5 py-3 text-sm font-semibold text-neutral-200 transition hover:border-neutral-500"
              >
                View store
              </Link>
            </div>

            <div className="mt-6 space-y-1 text-sm">
              <div>
                <span className="font-medium text-neutral-200">WhatsApp:</span>{" "}
                +{brand.whatsappNumberE164}
              </div>
              <div className="text-neutral-400">
                No online payments — orders confirmed on WhatsApp
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div className="text-sm font-semibold text-neutral-200">
              Quick links
            </div>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link href="/#services" className="hover:text-white">Services</Link></li>
              <li><Link href="/#store" className="hover:text-white">Store</Link></li>
              <li><Link href="/#contact" className="hover:text-white">Contact</Link></li>
              <li><Link href="/store" className="hover:text-white">Browse categories</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <div className="text-sm font-semibold text-neutral-200">
              Top categories
            </div>
            <ul className="mt-4 space-y-3 text-sm">
              {topCats.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/store/${c.slug}`}
                    className="hover:text-white"
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      {/* bottom bar */}
      <div className="border-t border-neutral-800">
        <Container>
          <div className="flex flex-col gap-4 py-6 text-sm md:flex-row md:items-center md:justify-between">
            <div className="text-neutral-400">
              © {year}{" "}
              <span className="font-medium text-neutral-200">
                {brand.name}
              </span>
              . All rights reserved.
            </div>

            <div className="flex flex-wrap gap-6">
              <a href="https://www.instagram.com/_custograf/?hl=en" className="hover:text-white">Instagram</a>
              <a href="https://www.linkedin.com/company/custograf/" className="hover:text-white">LinkedIn</a>
              <a href="#" className="hover:text-white">Google Business</a>
              <a href={waLink} className="hover:text-white">WhatsApp</a>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
