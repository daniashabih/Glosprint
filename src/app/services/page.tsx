import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ServicesListing from "@/components/sections/ServicesListing";
import CtaBanner from "@/components/sections/CtaBanner";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Commercial & Luxury Printing Services Dubai | GLOSPRINT",
  description:
    "Explore GLOSPRINT's comprehensive printing services in Dubai: custom sticker printing, luxury business cards, rigid boxes, packaging, brochures, corporate stationery, signage, and offset printing.",
  canonicalPath: "/services",
  keywords: [
    "Printing Services in Dubai",
    "Custom Sticker Printing Dubai",
    "Commercial Printers Dubai",
    "Luxury Printing Dubai",
    "Custom Packaging Dubai",
    "Business Card Printing Dubai",
    "Brochure Printing Dubai",
  ],
});

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <div className="bg-[#EEEAE2] border-b border-[#DED8CE] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "Services", url: "/services" }]} />

          <div className="mt-6 max-w-3xl">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#B8734E]">
              Bespoke Print Solutions
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-light text-[#14243A] font-serif leading-tight">
              Our Printing Services
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#626B75] font-light leading-relaxed">
              Explore our complete suite of commercial, digital, sticker, packaging, and architectural print specialties engineered to elevate corporate and luxury brands in Dubai.
            </p>
          </div>
        </div>
      </div>

      {/* Featured Spotlight: Custom Sticker Printing */}
      <section className="bg-[#FAF8F3] border-b border-[#DED8CE] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#DED8CE] rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-md hover:border-[#B8734E] transition-all">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 border border-[#DED8CE]">
                <Image
                  src="/stickers/hero-stickers.jpg"
                  alt="Custom Sticker Printing Dubai"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-1.5 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EEEAE2] text-[11px] font-semibold text-[#B8734E] uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" />
                  <span>Featured Service</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-medium text-[#14243A]">
                  Custom Sticker & Label Printing Studio
                </h3>
                <p className="text-xs sm:text-sm text-[#626B75] max-w-2xl font-light">
                  Die-cut vinyl, holographic decals, waterproof outdoor stickers, and continuous roll packaging labels with 24–48h express turnaround across the UAE.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
              <Link
                href="/services/sticker-printing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#14243A] hover:bg-[#B8734E] text-white text-xs font-bold uppercase tracking-wider rounded-full transition-colors shadow-xs"
              >
                <span>Explore Sticker Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid Section with Filter */}
      <section className="py-20 md:py-28 bg-[#FAF8F3] border-b border-[#DED8CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServicesListing />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}