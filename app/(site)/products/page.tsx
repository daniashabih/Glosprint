import { Suspense } from "react";
import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CatalogView from "@/components/catalog/CatalogView";
import CtaBanner from "@/components/sections/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Printing Products Catalog Dubai | 66 Items | GLOSPRINT",
  description:
    "Browse GLOSPRINT's full catalog of 66 commercial & luxury print products in Dubai: stickers, foil cards, rigid boxes, brochures & banners. Request a quote.",
  canonicalPath: "/products",
  keywords: [
    "Printing Products Catalog Dubai",
    "Business Cards Dubai",
    "Packaging Boxes Dubai",
    "Custom Stickers Dubai",
    "Roll Up Banners Dubai",
    "Brochure Printing Dubai",
    "Corporate Gifts Dubai",
    "Commercial Printing UAE",
  ],
});

export default function ProductsPage() {
  return (
    <>
      {/* Header Banner */}
      <div className="bg-[#0D0D10] border-b border-[#27272A] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "Products", url: "/products" }]} />

          <div className="mt-6 max-w-3xl">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#D4AF37]">
              Complete Commercial Catalog
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-light text-white font-serif leading-tight">
              Commercial &amp; Luxury Printing Products in Dubai
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#A1A1AA] font-light leading-relaxed">
              Explore our full spectrum of 66 industrial and bespoke print formats. Filter by category, paper stock, or luxury finishing, and request a tailored trade quotation.
            </p>
          </div>
        </div>
      </div>

      {/* Main Catalog Body */}
      <div className="bg-[#050505] border-b border-[#27272A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Suspense
            fallback={
              <div className="py-20 text-center text-xs text-[#A1A1AA]">
                Loading GLOSPRINT product catalog...
              </div>
            }
          >
            <CatalogView />
          </Suspense>
        </div>
      </div>

      {/* Conversion Banner */}
      <CtaBanner />
    </>
  );
}
