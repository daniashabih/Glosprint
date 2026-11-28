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
    <section className="hero w-full max-w-none m-0 p-0 overflow-hidden bg-[#FAF8F3] border-b border-[#DED8CE] relative">
      {/* Ambient background accents */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-[500px] w-[500px] rounded-full bg-[#EEEAE2] blur-3xl opacity-70" />
      <div className="pointer-events-none absolute left-1/3 bottom-0 h-72 w-72 rounded-full bg-[#B8734E]/10 blur-3xl" />

      {/* Hero Inner 2-column full-width grid matching exact specifications */}
      <div className="hero-inner w-full min-h-[560px] lg:min-h-[640px] xl:min-h-[720px] 2xl:min-h-[760px] grid grid-cols-1 lg:grid-cols-2 items-stretch">
        
        {/* LEFT COLUMN: Hero Content */}
        <div className="flex flex-col justify-center px-5 sm:px-8 md:px-12 lg:pl-12 lg:pr-8 xl:pl-20 xl:pr-12 2xl:pl-28 py-10 sm:py-14 lg:py-16 z-10">
          
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <div className="inline-block border-b-2 border-[#B8734E] pb-1">
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.26em] text-[#14243A]">
                PREMIUM PRINTING SOLUTIONS
              </span>
            </div>
            <Sparkles className="h-4 w-4 text-[#B8734E]" aria-hidden="true" />
          </div>

          {/* Main Heading */}
          <h1 className="mt-5 font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.6rem] xl:text-[4.4rem] 2xl:text-[5rem] font-bold tracking-tight leading-[1.08] text-[#14243A]">
            <span>Print Your Ideas.</span>
            <span className="block text-[#B8734E] mt-1 sm:mt-2">Make Them Unforgettable.</span>
          </h1>

          {/* Description */}
          <p className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-lg xl:text-xl font-normal leading-relaxed text-[#626B75] max-w-xl">
            From custom stickers to premium business cards, we deliver exceptional printing solutions that bring your brand to life.
          </p>

          {/* Dual Category Spotlight Badges */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <Link
              href="#sticker-section"
              className="group inline-flex items-center gap-2 rounded-full bg-[#EEEAE2] hover:bg-[#FFFFFF] border border-[#DED8CE] px-3.5 py-1.5 text-xs font-semibold text-[#14243A] transition-all duration-200 hover:border-[#B8734E] shadow-2xs"
            >
              <span className="h-2 w-2 rounded-full bg-[#B8734E]" />
              <span>Custom Stickers: Die-Cut &bull; Waterproof &bull; Holographic</span>
            </Link>
            <Link
              href="#business-cards-section"
              className="group inline-flex items-center gap-2 rounded-full bg-[#EEEAE2] hover:bg-[#FFFFFF] border border-[#DED8CE] px-3.5 py-1.5 text-xs font-semibold text-[#14243A] transition-all duration-200 hover:border-[#B8734E] shadow-2xs"
            >
              <span className="h-2 w-2 rounded-full bg-[#14243A]" />
              <span>Business Cards: Gold Foil &bull; Spot UV &bull; Embossed</span>
            </Link>
          </div>

          {/* Call-To-Action Buttons */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 sm:gap-5">
            <Link
              href="/services"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#14243A] px-7 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold text-white shadow-[0_12px_28px_-10px_rgba(20,36,58,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B8734E] hover:shadow-[0_16px_32px_-10px_rgba(184,115,78,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14243A]"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/request-a-quote"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-[#B8734E] bg-white/80 px-6 py-3 sm:px-7 sm:py-3.5 text-sm sm:text-base font-semibold text-[#14243A] backdrop-blur-xs shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#14243A] hover:bg-[#EEEAE2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8734E]"
            >
              <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-[#B8734E] text-white transition-colors duration-300 group-hover:bg-[#14243A]">
                <Play className="h-3 w-3 fill-current ml-0.5" />
              </span>
              <span>Request a Quote</span>
            </Link>
          </div>

          {/* Desktop Trust Pillars - 4 items with dividers */}
          <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DED8CE] items-center pt-8 mt-10 border-t border-[#DED8CE]">
            {features.map((feature, idx) => (
              <div
                key={feature.label}
                className={`flex items-center gap-2.5 py-2 sm:py-0 ${
                  idx === 0 ? "sm:pr-3" : idx === features.length - 1 ? "sm:pl-3" : "sm:px-3"
                }`}
              >
                <feature.icon className="h-4 w-4 shrink-0 text-[#B8734E]" strokeWidth={2} />
                <div>
                  <span className="block text-xs font-semibold text-[#14243A] leading-snug">
                    {feature.label}
                  </span>
                  <span className="block text-[10px] text-[#626B75] leading-tight">
                    {feature.detail}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* RIGHT COLUMN: Product Photography Composition */}
        {/* Full-width right edge, exactly matching hero height, zero right-side spacing */}
        <div className="relative w-full h-[440px] sm:h-[520px] md:h-[600px] lg:h-auto min-h-[440px] lg:min-h-full flex items-stretch overflow-hidden bg-[#EEEAE2]">
          
          {/* Subtle gradient blend on the left edge for seamless transition */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 xl:w-28 bg-gradient-to-r from-[#FAF8F3] via-[#FAF8F3]/30 to-transparent z-10 hidden lg:block" />

          {/* Main high-resolution photography canvas */}
          <div className="relative w-full h-full">
            <Image
              src="/images/hero/glosprint-hero-photography.jpg"
              alt="GLOSPRINT Premium Printing Showcase — Custom Die-Cut Stickers, Luxury Copper Foil & Embossed Business Cards, and Rigid Packaging"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="hero-image object-cover object-center lg:object-left"
            />

            {/* Floating Spec Tag 1: Custom Stickers (Top Left on image) */}
            <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20 hidden sm:flex items-center gap-2.5 bg-[#FAF8F3]/95 backdrop-blur-md px-3.5 py-2 rounded-full border border-[#DED8CE] shadow-lg">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#B8734E] text-white shrink-0">
                <Sparkles className="h-3 w-3" />
              </span>
              <div>
                <span className="block text-xs font-bold text-[#14243A]">Custom Stickers</span>
                <span className="block text-[10px] text-[#626B75]">Die-Cut &bull; Waterproof &bull; Holographic</span>
              </div>
            </div>

            {/* Floating Spec Tag 2: Luxury Business Cards (Bottom Right on image) */}
            <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 z-20 hidden sm:flex items-center gap-2.5 bg-[#14243A]/95 text-white backdrop-blur-md px-3.5 py-2 rounded-full border border-[#B8734E]/50 shadow-xl">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#B8734E] text-white shrink-0">
                <CheckCircle2 className="h-3 w-3" />
              </span>
              <div>
                <span className="block text-xs font-bold text-white">Luxury Business Cards</span>
                <span className="block text-[10px] text-[#DED8CE]">Hot Foil Stamped &bull; 600 GSM Cotton</span>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Mobile Trust Pillars: 2x2 grid */}
      <div className="sm:hidden px-4 py-4 bg-[#EEEAE2] border-t border-[#DED8CE] grid grid-cols-2 gap-3">
        {features.map((feature) => (
          <div key={feature.label} className="flex items-center gap-2">
            <feature.icon className="h-4 w-4 shrink-0 text-[#B8734E]" strokeWidth={2} />
            <span className="text-[11px] font-semibold text-[#14243A] leading-tight">
              {feature.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
