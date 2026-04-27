"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  brand,
  buildWhatsAppLink,
  formatMoney,
  getCategoryBySlug,
  Product,
} from "@/lib/catalog";

export default function ProductCard({ p }: { p: Product }) {
  const [open, setOpen] = useState(false);

  const cat = getCategoryBySlug(p.categorySlug);
  const categoryTitle = cat?.title ?? p.categorySlug;

  // Modal form state (inside card is fine)
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState(p.variants?.size?.[0] || "");
  const [thickness, setThickness] = useState(p.variants?.thickness?.[0] || "");
  const [finish, setFinish] = useState(p.variants?.finish?.[0] || "");
  const [notes, setNotes] = useState("");

  // Reset selections when opening a different product (or opening again)
  useEffect(() => {
    if (!open) return;
    setQty(1);
    setSize(p.variants?.size?.[0] || "");
    setThickness(p.variants?.thickness?.[0] || "");
    setFinish(p.variants?.finish?.[0] || "");
    setNotes("");
  }, [open, p.slug]); // p.slug ensures correct reset per product

  // ESC + lock body scroll when modal is open
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const waLink = useMemo(() => {
    return buildWhatsAppLink({
      numberE164: brand.whatsappNumberE164, // "923336774427"
      productTitle: p.title,
      productSlug: p.slug,
      qty,
      notes,
      selections: {
        Category: categoryTitle,
        Size: size || undefined,
        Thickness: thickness || undefined,
        Finish: finish || undefined,
      },
    });
  }, [categoryTitle, finish, notes, p.slug, p.title, qty, size, thickness]);

  const img = p.images?.[0] || "/images/placeholder.jpg";

  return (
    <>
      {/* Card */}
      <div className="rounded-2xl border bg-white p-4 shadow-sm transition hover:shadow-md">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-neutral-100">
          <Image src={img} alt={p.title} fill className="object-cover" />
        </div>

        <div className="mt-4 text-sm font-semibold text-custograf-navy">{p.title}</div>
        <div className="mt-1 text-sm text-neutral-600">{p.shortDesc}</div>

        <div className="mt-3 text-sm font-semibold">
          {formatMoney(p.currency, p.basePrice)}
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-4 inline-flex items-center text-sm font-medium text-custograf-navy underline underline-offset-4 hover:opacity-80"
        >
          View details
        </button>
      </div>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          {/* Overlay (click to close) */}
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Panel */}
          <div className="relative w-full max-w-5xl overflow-hidden rounded-3xl border bg-white shadow-2xl">
            <div className="grid max-h-[90vh] gap-0 md:grid-cols-2">
              {/* Left: Image */}
              <div className="flex items-center justify-center bg-neutral-50 p-6 md:min-h-[520px]">
  <div className="relative aspect-square w-full max-w-[420px] overflow-hidden rounded-2xl border border-neutral-200 bg-white">
    <Image
      src={img}
      alt={p.title}
      fill
      sizes="(max-width: 768px) 100vw, 420px"
      className="object-contain p-4"
    />
  </div>
</div>

              {/* Right: Details */}
              <div className="max-h-[90vh] overflow-y-auto p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold tracking-widest text-neutral-500">
                      {categoryTitle.toUpperCase()}
                    </div>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-custograf-navy">
                      {p.title}
                    </h2>
                    <p className="mt-2 text-sm text-neutral-600">{p.shortDesc}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-xl border px-3 py-2 text-sm hover:bg-neutral-50"
                  >
                    ✕
                  </button>
                </div>

                <div className="mt-4 text-lg font-semibold">
                  {formatMoney(p.currency, p.basePrice)}
                </div>

                {/* Variants */}
                <div className="mt-6 space-y-4">
                  {p.variants?.size?.length ? (
                    <VariantSelect label="Size" value={size} setValue={setSize} options={p.variants.size} />
                  ) : null}

                  {p.variants?.thickness?.length ? (
                    <VariantSelect label="Thickness" value={thickness} setValue={setThickness} options={p.variants.thickness} />
                  ) : null}

                  {p.variants?.finish?.length ? (
                    <VariantSelect label="Finish" value={finish} setValue={setFinish} options={p.variants.finish} />
                  ) : null}

                  {/* Qty */}
                  <div>
                    <label className="text-sm font-medium">Quantity</label>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        className="rounded-xl border px-3 py-2 text-sm hover:bg-neutral-50"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        type="button"
                      >
                        -
                      </button>
                      <div className="min-w-10 text-center text-sm font-medium">{qty}</div>
                      <button
                        className="rounded-xl border px-3 py-2 text-sm hover:bg-neutral-50"
                        onClick={() => setQty((q) => q + 1)}
                        type="button"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="text-sm font-medium">Notes (optional)</label>
                    <textarea
                      className="mt-2 w-full rounded-2xl border p-3 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Size details, color, text, delivery city, reference link, etc."
                    />
                  </div>

                  {/* WhatsApp CTA */}
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                    style={{ backgroundColor: "#9F1239" }}
                  >
                    Order on WhatsApp
                  </a>

                  {/* Full description */}
                  <div className="rounded-2xl border bg-white p-4">
                    <div className="text-sm font-semibold text-custograf-navy">Description</div>
                    <div className="mt-2 text-sm leading-relaxed text-neutral-700">
                      {p.description}
                    </div>
                  </div>

                  <div className="text-xs text-neutral-500">
                    No online payments — orders confirmed on WhatsApp.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function VariantSelect({
  label,
  value,
  setValue,
  options,
}: {
  label: string;
  value: string;
  setValue: (v: string) => void;
  options: string[];
}) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <select
        className="mt-2 w-full rounded-2xl border bg-white p-3 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}