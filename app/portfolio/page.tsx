import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PortfolioGallery from "@/components/sections/PortfolioGallery";
import CtaBanner from "@/components/sections/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Print Portfolio Dubai | Luxury Client Works | GLOSPRINT",
  description:
    "Explore GLOSPRINT's portfolio of luxury packaging, hot foil business cards, corporate stationery, lookbooks & signage fabricated in Dubai. View our work.",
  canonicalPath: "/portfolio",
  keywords: [
    "Printing Portfolio Dubai",
    "Luxury Packaging Showcase",
    "Foil Stamped Cards Gallery",
    "Commercial Print Samples Dubai",
    "Signage Projects UAE",
    "Print Craftsmen Dubai",
  ],
});

export default function PortfolioPage() {
  return (
    <>
      {/* Page Header */}
      <div className="bg-[#0D0D10] border-b border-[#27272A] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "Portfolio", url: "/portfolio" }]} />
          
          <div className="mt-6 max-w-3xl">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#D4AF37]">
              Artisan Portfolio
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-light text-white font-serif leading-tight">
              Commercial &amp; Luxury Print Portfolio in Dubai
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#A1A1AA] font-light leading-relaxed">
              Discover how our mastery of Heidelberg offset presses, bespoke Swiss cutting, and hand-applied luxury foils brings corporate and luxury brand identities to life.
            </p>
          </div>
        </div>
      </div>

      {/* Main Portfolio Interactive Gallery */}
      <section className="py-20 md:py-28 bg-[#050505] border-b border-[#27272A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PortfolioGallery />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
