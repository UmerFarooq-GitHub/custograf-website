"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { brand, categories } from "@/lib/catalog";
// import { useTheme } from "@/components/useTheme";

export default function Navbar() {
  // const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const topCategories = useMemo(() => categories.slice(0, 6), []);

  const accent = "#9F1239"; // keep your maroon accent

  const navLink =
    "text-sm font-medium text-[rgb(var(--muted))] hover:text-[rgb(var(--fg))] transition";

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[rgb(var(--border))] bg-[rgb(var(--bg))]/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Left: Logo */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/images/brand/custograf-logo.png"
                alt="Custograf"
                width={140}
                height={36}
                className="h-8 w-auto"
                priority
              />
            </Link>

            <span className="hidden rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--card))] px-3 py-1 text-xs text-[rgb(var(--muted))] md:inline-flex">
              {brand.tagline || "Premium customized printing"}
            </span>
          </div>

          {/* Center: Nav (desktop) */}
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="#services" className={navLink}>
              Services
            </Link>
            <Link href="#store" className={navLink}>
              Store
            </Link>
            <Link href="#contact" className={navLink}>
              Contact
            </Link>

            {/* simple dropdown-like list */}
            <div className="group relative">
              <button className={`${navLink} inline-flex items-center gap-2`}>
                Categories
                <span className="text-xs opacity-70">▾</span>
              </button>

              <div className="invisible absolute left-0 top-full mt-2 w-80 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
                <div className="px-3 py-2 text-xs font-semibold tracking-widest text-[rgb(var(--muted))]">
                  TOP CATEGORIES
                </div>

                <div className="grid gap-1">
                  {topCategories.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/store/${c.slug}`}
                      className="rounded-xl px-3 py-2 text-sm text-[rgb(var(--fg))] hover:bg-black/5 dark:hover:bg-white/5"
                    >
                      <div className="font-medium">{c.title}</div>
                      <div className="text-xs text-[rgb(var(--muted))]">
                        {c.subtitle}
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-2 px-2">
                  <Link
                    href="/store"
                    className="inline-flex w-full items-center justify-center rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] px-3 py-2 text-sm font-medium hover:opacity-90"
                  >
                    View all categories
                  </Link>
                </div>
              </div>
            </div>
          </nav>

          {/* Right: actions */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            {/* <button
              onClick={toggleTheme}
              className="inline-flex h-10 items-center justify-center rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] px-3 text-sm font-medium text-[rgb(var(--fg))] hover:opacity-90"
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {theme === "dark" ? "Dark" : "Light"}
            </button> */}

            {/* WhatsApp CTA (desktop) */}
            <a
              href={`https://wa.me/${brand.whatsappNumberE164}`}
              target="_blank"
              rel="noreferrer"
              className="hidden h-10 items-center justify-center rounded-xl px-4 text-sm font-medium text-white shadow-sm transition hover:opacity-95 md:inline-flex"
              style={{ backgroundColor: accent }}
            >
              WhatsApp
            </a>

            {/* Mobile menu */}
            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 items-center justify-center rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] px-3 text-sm font-medium md:hidden"
              aria-label="Open menu"
            >
              Menu
            </button>
          </div>
        </div>

        {/* Mobile panel */}
        {open && (
          <div className="md:hidden">
            <div className="mb-4 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-3">
              <div className="grid gap-2">
                <Link
                  href="#services"
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5"
                >
                  Services
                </Link>
                <Link
                  href="#store"
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5"
                >
                  Store
                </Link>
                <Link
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5"
                >
                  Contact
                </Link>

                <div className="mt-2 border-t border-[rgb(var(--border))] pt-2">
                  <div className="px-3 py-2 text-xs font-semibold tracking-widest text-[rgb(var(--muted))]">
                    Categories
                  </div>

                  {topCategories.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/store/${c.slug}`}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/5"
                    >
                      {c.title}
                    </Link>
                  ))}

                  <Link
                    href="/store"
                    onClick={() => setOpen(false)}
                    className="mt-2 inline-flex w-full items-center justify-center rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] px-3 py-2 text-sm font-medium hover:opacity-90"
                  >
                    View all
                  </Link>

                  <a
                    href={`https://wa.me/${brand.whatsappNumberE164}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex w-full items-center justify-center rounded-xl px-3 py-2 text-sm font-medium text-white hover:opacity-95"
                    style={{ backgroundColor: accent }}
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
