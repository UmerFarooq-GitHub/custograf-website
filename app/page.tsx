"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Container from "@/components/Container";
import { brand, categories } from "@/lib/catalog";
import Image from "next/image";
import SectionDivider from "@/components/SectionDivider";
function useTypewriterLoop(words: string[], opts?: { typeMs?: number; deleteMs?: number; pauseMs?: number }) {
  const typeMs = opts?.typeMs ?? 55;
  const deleteMs = opts?.deleteMs ?? 35;
  const pauseMs = opts?.pauseMs ?? 1200;

  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [mode, setMode] = useState<"typing" | "pausing" | "deleting">("typing");

  useEffect(() => {
    const full = words[wordIndex] ?? "";
    let t: any;

    if (mode === "typing") {
      if (text.length < full.length) {
        t = setTimeout(() => setText(full.slice(0, text.length + 1)), typeMs);
      } else {
        setMode("pausing");
      }
    }

    if (mode === "pausing") {
      t = setTimeout(() => setMode("deleting"), pauseMs);
    }

    if (mode === "deleting") {
      if (text.length > 0) {
        t = setTimeout(() => setText(text.slice(0, -1)), deleteMs);
      } else {
        setWordIndex((i) => (i + 1) % words.length);
        setMode("typing");
      }
    }

    return () => clearTimeout(t);
  }, [text, mode, wordIndex, words, typeMs, deleteMs, pauseMs]);

  return text;
}


export default function HomePage() {
  const accent = "#9F1239";
 const words = useMemo(
    () => [
      "Paper & Card Prints",
    "Business Stationery",
    "Product Packaging",
    "Large Format Signage",
    "Branded Merchandise",
    "Corporate Awards",
    "Acrylic & Laser Cut Products",
    ],
    []
  );
const typed = useTypewriterLoop(words, { typeMs: 55, deleteMs: 35, pauseMs: 1200 });
  const cardBase =
    "rounded-2xl border border-neutral-200 bg-white transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.18)]";

  return (
    <main>
      {/* Hero */}
      

{/* Hero */}
<section className="relative overflow-hidden mt-17">
  {/* soft brand wash */}
  <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-white" />
  <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-custograf-red/10 blur-3xl" />

  <Container>
    <div className="relative grid items-center gap-12 py-20 md:grid-cols-12 md:py-28">
      {/* LEFT */}
      <div className="md:col-span-6 md:pr-10">

        <div className="text-xs font-semibold tracking-widest text-neutral-500">
          CUSTOM PRINTING STUDIO
        </div>

        {/* keep your existing text settings */}
        
        <h1 className="mt-3 border-l-4 border-[#9F1239] pl-6 text-5xl font-semibold tracking-tight leading-[1.05] text-custograf-navy md:text-7xl">
          Premium <br />
          <span className="text-[#9F1239]">Customized</span> <br />

          <span className="relative inline-block align-baseline">
  {/* ✅ fixed width + fixed height => no wrap-jump + no overlap */}
  <span className="block max-w-[24ch] min-h-[2.2em] leading-[1.05]">
    {typed}
  </span>

  {/* caret */}
  <span className="absolute -right-2 top-0 inline-block h-[1em] w-[2px] bg-[#9F1239] animate-pulse" />
</span>
        </h1>



        <div className="mt-5 h-1 w-20 rounded-full bg-custograf-red" />

        <p className="mt-6 text-lg leading-relaxed text-neutral-700">
          Paper printing, packaging, large-format signage, merchandise, awards,
          and acrylic laser-cut work — explore categories and place orders
          directly on WhatsApp.
        </p>

        {/* Buttons */}
        <div className="relative z-10 mt-10 flex flex-wrap gap-3">
          {/* FIX: force visible text + background */}
          <Link
            href="#store"
            className="inline-flex min-w-[160px] items-center justify-center rounded-xl px-7 py-3.5 text-sm font-medium shadow-sm transition hover:opacity-95"
            style={{ backgroundColor: "#9F1239", color: "#FFFFFF" }}
          >
            Explore Store
          </Link>

          <Link
            href="#contact"
            className="inline-flex min-w-[160px] items-center justify-center rounded-xl border border-neutral-300 bg-white px-7 py-3.5 text-sm font-medium text-custograf-navy shadow-sm transition hover:border-custograf-red hover:text-custograf-red"
          >
            Contact
          </Link>
        </div>
      </div>

      {/* RIGHT (bigger image) */}
      <div className="md:col-span-6 md:min-w-[520px]">

        <div className="relative">
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-tr from-red-100 to-transparent blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-neutral-200 bg-white shadow-xl">
            <Image
              src="/images/hero/custograf-virtual-shop.png"
              alt="Custograf custom printing products – packaging, merchandise, signage and acrylic items"
              width={1400}
              height={900}
              priority
              className="h-[320px] w-full object-cover md:h-[460px]"
            />
          </div>
        </div>
      </div>
    </div>
  </Container>
</section>

<SectionDivider />

      {/* Services */}
      {/* Services */}
<section id="services" className="py-20 md:py-24 mb-9 mt-8">
  <Container>
    <div className="grid gap-10 md:grid-cols-2 md:items-start">
      {/* LEFT (sticky) */}
      <div className="md:sticky md:top-24">
        <div className="text-xs font-semibold tracking-widest text-neutral-500">
          WHAT WE DO
        </div>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-custograf-navy md:text-4xl">
          Custom printing, branding & acrylic work — end to end
        </h2>

        <p className="mt-4 text-neutral-700">
          We handle design-to-delivery: print setup, material selection, finishing, and packaging.
          Order on WhatsApp and we confirm timeline and price.
        </p>

        {/* Add small “proof points” to balance height (real content) */}
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {[
            { title: "Fast quotes", desc: "Same-day pricing on most items." },
            { title: "Custom sizes", desc: "Made to your exact dimensions." },
            { title: "Design support", desc: "Share text/logo—we guide layout." },
            { title: "Bulk orders", desc: "Corporate & event quantities." },
          ].map((x) => (
            <div
              key={x.title}
              className="rounded-2xl border border-neutral-200 bg-white p-4"
            >
              <div className="text-sm font-semibold text-custograf-navy">{x.title}</div>
              <div className="mt-1 text-sm text-neutral-700">{x.desc}</div>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="#store"
            className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
            style={{ backgroundColor: "#9F1239" }}
          >
            Explore categories
          </Link>

          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-xl border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-custograf-navy shadow-sm transition hover:border-neutral-400"
          >
            Get a quote
          </Link>
        </div>

        {/* Optional: micro note */}
        <div className="mt-4 text-xs text-neutral-500">
          Orders confirmed on WhatsApp • No online payments
        </div>
      </div>

      {/* RIGHT */}
      <div className="grid gap-6 md:grid-cols-2">
        {[
          {
            title: "Paper & card printing",
            desc: "Business cards, flyers, brochures, invoices, bill books, letterheads, envelopes.",
          },
          {
            title: "Packaging & labels",
            desc: "Product boxes, sleeves, tags, stickers, barcode/QR labels, seals.",
          },
          {
            title: "Large format signage",
            desc: "Panaflex, vinyl, one-way vision, standees, backdrops, shop boards.",
          },
          {
            title: "Merch & souvenirs",
            desc: "T-shirts, caps, mugs, bottles, shields, medals, badges, trophies.",
          },
          {
            title: "Acrylic & laser cutting",
            desc: "Nameplates, desk plates, wall logos, custom shapes, engraving, UV print.",
          },
          {
            title: "Finishing & delivery",
            desc: "Lamination, binding, mounting, die-cut, packing. Guidance for delivery.",
          },
        ].map((x) => (
          <div
            key={x.title}
            className="rounded-2xl border border-neutral-200 bg-white p-7 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.25)] transition hover:-translate-y-1"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: "#9F1239" }}
              />
              <div className="text-base font-semibold text-custograf-navy">{x.title}</div>
            </div>
            <div className="mt-2 text-sm leading-relaxed text-neutral-700">{x.desc}</div>
          </div>
        ))}
      </div>
    </div>
  </Container>
</section>

<SectionDivider />

{/* Store */}
<section
  id="store"
  className="bg-gradient-to-b from-neutral-50 to-white py-24 md:py-28"
>
  <Container>
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight text-custograf-navy md:text-4xl">
          Store
        </h2>
        <p className="mt-4 text-neutral-700">
          Browse categories and products. Checkout is via WhatsApp (no payments on site).
        </p>
      </div>

      <Link
        href="/store"
        className="inline-flex items-center justify-center rounded-xl border border-neutral-300 bg-white px-5 py-2.5 text-sm font-medium text-custograf-navy shadow-sm transition hover:opacity-90"
      >
        View all
      </Link>
    </div>

    <div className="mt-12 grid gap-6 md:grid-cols-3">
      {categories.map((c) => (
        <Link
          key={c.slug}
          href={`/store/${c.slug}`}
          className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.18)]"
        >
          {/* Image */}
          <div className="relative h-52 w-full overflow-hidden">
            <img
              src={c.image} // ✅ now points to /images/categories/*.png
              alt={c.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />

            {c.isPrimary && (
              <div
                className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-white shadow-sm"
                style={{ backgroundColor: accent }}
              >
                Start here
              </div>
            )}

            {/* subtle gradient for better text contrast (optional but premium) */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/10 to-transparent" />
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="text-xs font-semibold tracking-widest text-neutral-500">
              CATEGORY
            </div>

            <div className="mt-3 border-l-4 pl-5" style={{ borderColor: accent }}>
              <div className="text-lg font-semibold text-custograf-navy">
                {c.title}
              </div>
              <div className="mt-2 text-sm text-neutral-700">{c.subtitle}</div>
            </div>

            <div className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-custograf-navy">
              Open category{" "}
              <span 
                className="transition group-hover:translate-x-1"
                style={{ color: accent }}
              >
                →
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </Container>
</section>

      
<SectionDivider />

      {/* Contact */}
      {/* Contact */}
<section id="contact" className="relative py-20 md:py-24 mb-8 mt-9">
  {/* background accents */}
  <div className="pointer-events-none absolute inset-0 -z-10">
    <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-neutral-50" />
    <div
      className="absolute left-1/2 top-10 h-64 w-64 -translate-x-1/2 rounded-full blur-3xl"
      style={{ backgroundColor: `${accent}26` }}
    />
    <div className="absolute right-10 top-24 h-72 w-72 rounded-full bg-custograf-navy/10 blur-3xl" />
  </div>

  <Container>
    <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-[0_30px_70px_-35px_rgba(0,0,0,0.25)]">
      {/* top highlight bar */}
      <div
        className="h-1.5 w-full"
        style={{
          background: `linear-gradient(90deg, ${accent}, #171423, ${accent})`,
        }}
      />

      <div className="grid gap-10 p-10 md:grid-cols-2 md:p-12">
        {/* Left: message / value */}
        <div>
          <div className="text-xs font-semibold tracking-widest text-neutral-500">
            CONTACT & ORDERS
          </div>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-custograf-navy md:text-4xl">
            Place orders in minutes
          </h2>

          <p className="mt-4 text-neutral-700">
            Choose a category, open a product, and tap <span className="font-medium">“WhatsApp Now”</span>.
            We’ll confirm price, timeline, and delivery details.
          </p>

          {/* quick bullets */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              { title: "Quick response", desc: "Fast confirmation & ETA." },
              { title: "Custom quotes", desc: "Sizes, quantities & finish." },
              { title: "Delivery support", desc: "City-to-city guidance." },
              { title: "Proof-ready", desc: "Share design / text on chat." },
            ].map((x) => (
              <div key={x.title} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
                <div className="text-sm font-semibold text-custograf-navy">{x.title}</div>
                <div className="mt-1 text-sm text-neutral-700">{x.desc}</div>
              </div>
            ))}
          </div>

          {/* info chips */}
          <div className="mt-7 flex flex-wrap gap-3 text-sm">
            <div className="rounded-full border border-neutral-200 bg-white px-4 py-2">
              Brand: <span className="font-medium text-custograf-navy">{brand.name}</span>
            </div>
            <div className="rounded-full border border-neutral-200 bg-white px-4 py-2">
              WhatsApp:{" "}
              <span className="font-medium text-custograf-navy">+{brand.whatsappNumberE164}</span>
            </div>
          </div>
        </div>

        {/* Right: CTA panel */}
        <div className="relative">
          <div className="absolute inset-0 rounded-3xl border border-neutral-200 bg-gradient-to-b from-white to-neutral-50" />

          <div className="relative rounded-3xl p-8 md:p-9">
            <div className="text-sm font-semibold text-custograf-navy">Ready to order?</div>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700">
              Send your item details (size, quantity, finishing). If you have a design, attach it on WhatsApp.
            </p>

            {/* Primary CTA */}
            <a
              href={`https://wa.me/${brand.whatsappNumberE164}?text=${encodeURIComponent(
                "Assalam-o-Alaikum, I want to place an order from Custograf.\n\nCategory:\nProduct:\nQuantity:\nSize (if any):\nNotes:"
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center rounded-2xl px-7 py-4 text-sm font-semibold text-white shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)] transition hover:opacity-95"
              style={{ backgroundColor: accent }}
            >
              WhatsApp Now
            </a>

            {/* Secondary CTA */}
            <Link
              href="/store"
              className="mt-3 inline-flex w-full items-center justify-center rounded-2xl border border-neutral-300 bg-white px-7 py-4 text-sm font-semibold text-custograf-navy shadow-sm transition hover:border-neutral-400"
            >
              Browse categories
            </Link>

            {/* trust strip */}
            <div className="mt-6 grid gap-3 rounded-2xl border border-neutral-200 bg-white p-4 text-sm text-neutral-700">
              <div className="flex items-center justify-between">
                <span className="font-medium text-custograf-navy">Typical confirmation</span>
                <span>Same day</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-custograf-navy">Custom sizes</span>
                <span>Supported</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-custograf-navy">Bulk orders</span>
                <span>Available</span>
              </div>
            </div>

            <p className="mt-4 text-xs text-neutral-500">
              No online payments right now. Orders are confirmed on WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </div>
  </Container>
</section>
{/* <SectionDivider /> */}

    </main>
  );
}
