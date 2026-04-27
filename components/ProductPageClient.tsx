"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { brand, buildWhatsAppLink, formatMoney, Product } from "@/lib/catalog";

export default function ProductPageClient({ p }: { p: Product }) {
  if (!p) {
    return (
      <main className="py-12">
        <div className="mx-auto max-w-3xl px-4">
          <div className="rounded-2xl border bg-white p-6">Product not found.</div>
        </div>
      </main>
    );
  }

  const [qty, setQty] = useState(1);
  const [size, setSize] = useState(p.variants?.size?.[0] || "");
  const [thickness, setThickness] = useState(p.variants?.thickness?.[0] || "");
  const [finish, setFinish] = useState(p.variants?.finish?.[0] || "");
  const [notes, setNotes] = useState("");

  const waLink = useMemo(() => {
    return buildWhatsAppLink({
      numberE164: brand.whatsappNumberE164,
      productTitle: p.title,
      productSlug: p.slug,
      qty,
      notes,
      selections: {
        Size: size,
        Thickness: thickness,
        Finish: finish,
      },
    });
  }, [qty, notes, size, thickness, finish, p.title, p.slug]);

  const img = p.images?.[0] || "/images/placeholder.jpg";

  return (
    <main className="py-12">
      <div className="mx-auto w-full max-w-5xl px-4">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border bg-gray-50">
            <Image
              src={img}
              alt={p.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <h1 className="text-3xl font-semibold tracking-tight">{p.title}</h1>
            <div className="mt-2 text-gray-600">{p.shortDesc}</div>

            <div className="mt-5 text-lg font-semibold">
              {formatMoney(p.currency, p.basePrice)}
            </div>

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

              <div>
                <label className="text-sm font-medium">Quantity</label>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    className="rounded-xl border px-3 py-2 text-sm hover:bg-gray-50"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    type="button"
                  >
                    -
                  </button>
                  <div className="min-w-10 text-center text-sm font-medium">{qty}</div>
                  <button
                    className="rounded-xl border px-3 py-2 text-sm hover:bg-gray-50"
                    onClick={() => setQty((q) => q + 1)}
                    type="button"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">
                  Custom text / design notes (optional)
                </label>
                <textarea
                  className="mt-2 w-full rounded-2xl border p-3 text-sm outline-none focus:ring-2 focus:ring-gray-200"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Enter exact text, preferred font, color, any reference, delivery city, etc."
                />
              </div>

              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center rounded-2xl bg-gray-900 px-5 py-3 text-sm font-medium text-white hover:bg-black"
              >
                Place Order on WhatsApp
              </a>

              <div className="text-xs text-gray-500">
                No online payments. Order confirmation happens on WhatsApp.
              </div>
            </div>

            <div className="mt-8 rounded-2xl border bg-white p-5">
              <div className="text-sm font-medium">Description</div>
              <div className="mt-2 text-sm text-gray-600">{p.description}</div>
            </div>
          </div>
        </div>
      </div>
    </main>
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
        className="mt-2 w-full rounded-2xl border bg-white p-3 text-sm outline-none focus:ring-2 focus:ring-gray-200"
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
