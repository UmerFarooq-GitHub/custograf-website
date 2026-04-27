import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { brand } from "@/lib/catalog";

export const metadata: Metadata = {
  metadataBase: new URL("https://custograf.com"), // change later
  title: {
    default: `${brand.name} — ${brand.tagline}`,
    template: `%s — ${brand.name}`,
  },
  description:
    "Custograf creates premium custom acrylic products including name plates, signage, desk items and more. Order via WhatsApp.",
  openGraph: {
    title: `${brand.name} — ${brand.tagline}`,
    description:
      "Premium custom acrylic products. Browse the catalog and place orders via WhatsApp.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
