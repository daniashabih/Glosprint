import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gem, Palette, Play, ShieldCheck, Zap, Sparkles, CheckCircle2 } from "lucide-react";

const features = [
  { icon: Gem, label: "Exceptional Quality", detail: "HD German Press" },
  { icon: Zap, label: "Fast Turnaround", detail: "24-48h in Dubai" },
  { icon: Palette, label: "Full Color & Foil", detail: "100% Pantone Match" },
  { icon: ShieldCheck, label: "Artisan Finishing", detail: "Foil & Emboss" },
];

export default function Hero() {
  return (
    <section className="hero w-full max-w-none m-0 p-0 overflow-hidden bg-[#000000] border-b border-[#27272A] relative">
      {/* Ambient background accents */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-[500px] w-[500px] rounded-full bg-[#141416] blur-3xl opacity-50" />
      <div className="pointer-events-none absolute left-1/3 bottom-0 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />

      {/* Hero Inner 2-column full-width grid matching exact specifications */}
      <div className="hero-inner w-full max-w-[2000px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-stretch">
        
        {/* LEFT COLUMN: Hero Content */}
        <div className="flex flex-col justify-center px-4 xs:px-6 sm:px-8 md:px-12 lg:pl-10 lg:pr-8 xl:pl-16 xl:pr-12 2xl:pl-24 py-8 sm:py-10 lg:py-12 z-10">
          
          {/* Eyebrow */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="inline-block border-b-2 border-[#D4AF37] pb-1">
              <span className="text-[10px] xs:text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.26em] text-[#D4AF37]">
                PREMIUM PRINTING SOLUTIONS DUBAI
              </span>
            </div>
            <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
          </div>

          {/* Main Heading */}
          <h1 className="mt-4 sm:mt-5 font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-[3.1rem] xl:text-[3.8rem] 2xl:text-[4.2rem] font-bold tracking-tight leading-[1.1] text-white">
            <span>Premium Printing Press in Dubai.</span>
            <span className="block gold-gradient-text mt-1 sm:mt-2">Crafted for Luxury &amp; Business.</span>
          </h1>

          {/* Description */}
          <p className="mt-4 sm:mt-6 text-xs xs:text-sm sm:text-base lg:text-lg xl:text-xl font-normal leading-relaxed text-[#A1A1AA] max-w-xl">
            From custom die-cut stickers to luxury gold-foiled business cards and bespoke packaging, we engineer world-class commercial printing solutions that elevate corporate brands and retail businesses across Dubai and the UAE.
          </p>

          {/* Dual Category Spotlight Badges */}
          <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2 sm:gap-3">
            <Link
              href="#sticker-section"
              className="group inline-flex items-center gap-2 rounded-full bg-[#141416] hover:bg-[#1F1F23] border border-[#27272A] px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold text-white transition-all duration-200 hover:border-[#D4AF37] shadow-sm max-w-full"
            >
              <span className="h-2 w-2 rounded-full bg-[#D4AF37] shrink-0" />
              <span className="truncate xs:whitespace-normal">Custom Stickers: Die-Cut &bull; Waterproof &bull; Holographic</span>
            </Link>
            <Link
              href="#business-cards-section"
              className="group inline-flex items-center gap-2 rounded-full bg-[#141416] hover:bg-[#1F1F23] border border-[#27272A] px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold text-white transition-all duration-200 hover:border-[#D4AF37] shadow-sm max-w-full"
            >
              <span className="h-2 w-2 rounded-full bg-[#D4AF37] shrink-0" />
              <span className="truncate xs:whitespace-normal">Business Cards: Gold Foil &bull; Spot UV &bull; Embossed</span>
            </Link>
          </div>

          {/* Call-To-Action Buttons */}
          <div className="mt-6 sm:mt-10 flex flex-col xs:flex-row items-stretch xs:items-center gap-3 sm:gap-5">
            <Link
              href="/services"
              data-cta-name="Explore Our Services"
              data-analytics-location="hero_section"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] min-h-[46px] sm:min-h-[50px] px-6 py-3 sm:px-8 sm:py-4 text-xs xs:text-sm sm:text-base font-bold text-black shadow-[0_12px_28px_-10px_rgba(212,175,55,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F3E5AB] hover:shadow-[0_16px_32px_-10px_rgba(212,175,55,0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] w-full xs:w-auto text-center"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 shrink-0" />
            </Link>

            <Link
              href="/request-a-quote"
              data-cta-name="Request a Quote"
              data-analytics-location="hero_section"
              className="group inline-flex items-center justify-center gap-2.5 sm:gap-3 rounded-full border border-[#27272A] bg-[#141416] min-h-[46px] sm:min-h-[50px] px-5 py-3 sm:px-7 sm:py-3.5 text-xs xs:text-sm sm:text-base font-semibold text-white backdrop-blur-xs shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37] hover:bg-[#1F1F23] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] w-full xs:w-auto text-center"
            >
              <span className="flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-[#D4AF37] text-black transition-colors duration-300 group-hover:bg-[#F3E5AB] shrink-0">
                <Play className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-current ml-0.5" />
              </span>
              <span>Request a Quote</span>
            </Link>
          </div>

          {/* Desktop Trust Pillars - 4 items with dividers */}
          <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#27272A] items-center pt-8 mt-10 border-t border-[#27272A]">
            {features.map((feature, idx) => (
              <div
                key={feature.label}
                className={`flex items-center gap-2.5 py-2 sm:py-0 ${
                  idx === 0 ? "sm:pr-3" : idx === features.length - 1 ? "sm:pl-3" : "sm:px-3"
                }`}
              >
                <feature.icon className="h-4 w-4 shrink-0 text-[#D4AF37]" strokeWidth={2} />
                <div>
                  <span className="block text-xs font-semibold text-white leading-snug">
                    {feature.label}
                  </span>
                  <span className="block text-[10px] text-[#A1A1AA] leading-tight">
                    {feature.detail}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* RIGHT COLUMN: Product Photography Composition */}
        <div className="relative w-full h-[260px] xs:h-[320px] sm:h-[420px] md:h-[500px] lg:h-auto min-h-[260px] xs:min-h-[320px] lg:min-h-full flex items-stretch overflow-hidden bg-[#0A0A0C]">
          
          {/* Seamless gradient blend on the left edge into the pure black hero container */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 xl:w-36 bg-gradient-to-r from-[#000000] via-[#000000]/60 to-transparent z-10 hidden lg:block" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/40 via-transparent to-[#000000]/20 z-10" />

          {/* Main high-resolution photography canvas */}
          <div className="relative w-full h-full">
            <Image
              src="/images/services/corporate-stationery.jpg"
              alt="GLOSPRINT Premium Printing Solutions Dubai — Luxury Gold Foil Executive Stationery, Bespoke Business Cards, and Artisan Finishes"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="hero-image object-cover object-center"
            />

            {/* Floating Spec Tag 1: Executive Print Suites */}
            <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20 hidden sm:flex items-center gap-2.5 bg-black/90 backdrop-blur-md px-3.5 py-2 rounded-full border border-[#27272A] shadow-xl">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D4AF37] text-black shrink-0">
                <Sparkles className="h-3 w-3" />
              </span>
              <div>
                <span className="block text-xs font-bold text-white">Executive Print Suites</span>
                <span className="block text-[10px] text-[#A1A1AA]">Hot Foil Stamped &bull; Blind Embossed</span>
              </div>
            </div>

            {/* Floating Spec Tag 2: Luxury Business Cards */}
            <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 z-20 hidden sm:flex items-center gap-2.5 bg-black/90 text-white backdrop-blur-md px-3.5 py-2 rounded-full border border-[#D4AF37]/50 shadow-xl">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D4AF37] text-black shrink-0">
                <CheckCircle2 className="h-3 w-3" />
              </span>
              <div>
                <span className="block text-xs font-bold text-white">Luxury Business Cards</span>
                <span className="block text-[10px] text-[#F3E5AB]">Foil-Lined Envelopes &bull; 600 GSM Cotton</span>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Mobile Trust Pillars: 2x2 grid */}
      <div className="sm:hidden px-3 xs:px-4 py-3.5 bg-[#0A0A0C] border-t border-[#27272A] grid grid-cols-2 gap-2 xs:gap-3">
        {features.map((feature) => (
          <div key={feature.label} className="flex items-center gap-1.5 xs:gap-2">
            <feature.icon className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" strokeWidth={2} />
            <span className="text-[10px] xs:text-[11px] font-semibold text-white leading-tight">
              {feature.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
