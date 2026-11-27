import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { printingCapabilities } from "@/data/capabilities";
import { buildMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CtaBanner from "@/components/sections/CtaBanner";
import FinishesShowcase from "@/components/sections/FinishesShowcase";
import HowItWorks from "@/components/sections/HowItWorks";

export const metadata: Metadata = buildMetadata({
  title: "Commercial Printing Capabilities & Artisanal Finishes | GLOSPRINT Dubai",
  description:
    "Explore GLOSPRINT's 15 industrial printing and luxury finishing capabilities in Dubai: Offset litho, digital express, large format UV, hot foil stamping, embossing, raised 3D spot UV, and custom binding.",
  canonicalPath: "/printing-capabilities",
  keywords: [
    "Printing Capabilities Dubai",
    "Offset Printing Press Dubai",
    "Digital Printing Press UAE",
    "Gold Foil Stamping Dubai",
    "Embossing and Debossing Press",
    "Raised Spot UV Printing Dubai",
    "Large Format Printing Press",
  ],
});

export default function PrintingCapabilitiesPage() {
  return (
    <>
      {/* Header Banner */}
      <div className="bg-[#EEEAE2] border-b border-[#DED8CE] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ name: "Printing Capabilities", url: "/printing-capabilities" }]}
          />

          <div className="mt-6 max-w-3xl">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#B8734E]">
              Industrial & Artisanal Mastery
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-light text-[#14243A] font-serif leading-tight">
              Printing & Finishing Capabilities
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#626B75] font-light leading-relaxed">
              Explore our comprehensive repertoire of 15 advanced commercial printing technologies, tactile luxury embellishments, and structural bookbinding solutions crafted for world-class brand presentation.
            </p>
          </div>
        </div>
      </div>

      {/* Capabilities Navigation Quick Jump */}
      <div className="sticky top-20 z-30 bg-[#EEEAE2]/95 backdrop-blur-md border-b border-[#DED8CE] py-3 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-[#626B75] font-semibold uppercase tracking-wider shrink-0 mr-2">
            Techniques:
          </span>
          {printingCapabilities.map((cap) => (
            <a
              key={cap.id}
              href={`#${cap.slug}`}
              className="px-3 py-1 bg-[#FFFFFF] border border-[#DED8CE] hover:bg-[#EEEAE2] hover:border-[#B8734E] hover:text-[#B8734E] text-[#626B75] rounded-xs shrink-0 transition-colors"
            >
              {cap.name.split("(")[0].trim()}
            </a>
          ))}
        </div>
      </div>

      {/* Main Capabilities Listing */}
      <div className="py-16 md:py-24 bg-[#FAF8F3] border-b border-[#DED8CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {printingCapabilities.map((cap, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={cap.id}
                id={cap.slug}
                className="scroll-mt-36 pt-4 border-t border-[#DED8CE] first:border-t-0 first:pt-0"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  {/* Visual Image */}
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="relative aspect-4/3 w-full bg-[#FFFFFF] border border-[#DED8CE] rounded-xs overflow-hidden shadow-xl group">
                      <Image
                        src={cap.featuredImage}
                        alt={cap.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="text-[10px] font-semibold uppercase tracking-wider bg-[#FAF8F3]/90 border border-[#DED8CE] backdrop-blur-xs text-[#14243A] px-3 py-1 rounded-xs">
                          {cap.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Text Information */}
                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="space-y-2">
                      <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B8734E]">
                        Process {String(index + 1).padStart(2, "0")} • {cap.category}
                      </span>
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-light text-[#14243A]">
                        {cap.name}
                      </h2>
                      <p className="text-sm font-medium text-[#C98A63]">
                        {cap.tagline}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-[#626B75] font-light leading-relaxed">
                      {cap.explanation}
                    </p>

                    {/* Benefits */}
                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#14243A]">
                        Process Advantages & Benefits
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {cap.benefits.map((b, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 text-[#626B75] font-light"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#B8734E] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Suitable Products */}
                    <div className="p-4 bg-[#FFFFFF] border border-[#DED8CE] rounded-xs space-y-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#14243A]">
                        Optimal Applications & Formats:
                      </span>
                      <p className="text-xs text-[#626B75] font-light leading-relaxed">
                        {cap.suitableProducts.join(" • ")}
                      </p>
                    </div>

                    {/* Technical Specs if available */}
                    {cap.technicalSpecs && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-[11px]">
                        {cap.technicalSpecs.map((spec, sIdx) => (
                          <div
                            key={sIdx}
                            className="p-2.5 bg-[#EEEAE2] border border-[#DED8CE] rounded-xs"
                          >
                            <span className="text-[#626B75] block font-light">
                              {spec.label}
                            </span>
                            <span className="font-medium text-[#14243A] block mt-0.5">
                              {spec.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/request-a-quote?finishing=${encodeURIComponent(cap.name)}`}
                        className="inline-flex items-center gap-2 bg-[#B8734E] hover:bg-[#C98A63] text-[#FAF8F3] px-5 py-3 rounded-xs text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
                      >
                        <span>Request a Quote for {cap.name.split("(")[0].trim()}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      {cap.relatedProducts[0] && (
                        <Link
                          href={`/products/${cap.relatedProducts[0].slug}`}
                          className="inline-flex items-center gap-1.5 bg-[#FFFFFF] border border-[#DED8CE] hover:bg-[#EEEAE2] hover:border-[#B8734E] text-[#14243A] hover:text-[#B8734E] px-4 py-3 rounded-xs text-xs font-semibold uppercase tracking-wider transition-colors"
                        >
                          <span>See Example: {cap.relatedProducts[0].name}</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Production Verification & Scope Disclaimer */}
      <div className="bg-[#EEEAE2] py-12 border-b border-[#DED8CE]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#DED8CE] flex items-center justify-center mx-auto text-[#B8734E]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#14243A]">
            Production Capabilities & Verification Scope
          </h3>
          <p className="text-xs text-[#626B75] font-light leading-relaxed">
            Technical processes, finishing options, and press specifications described on this page reflect current commercial production standards. In-house production equipment, machinery parameters, and ISO color certifications are confirmed and scheduled during specific project onboarding.
          </p>
        </div>
      </div>

      {/* Editorial Finishes Showcase */}
      <FinishesShowcase />

      {/* Customer Workflow */}
      <HowItWorks />

      {/* Global Conversion Banner */}
      <CtaBanner />
    </>
  );
}
