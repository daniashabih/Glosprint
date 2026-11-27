import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gem, Palette, Play, ShieldCheck, Zap } from "lucide-react";

const features = [
  { icon: Gem, label: "Premium Quality" },
  { icon: Zap, label: "Fast Turnaround" },
  { icon: Palette, label: "Full Color Printing" },
  { icon: ShieldCheck, label: "Affordable Prices" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FAF8F3] border-b border-[#DED8CE]">
      {/* Soft beige ambient backdrop & decorative shapes */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full bg-[#EEEAE2] blur-3xl opacity-80" />
      <div className="pointer-events-none absolute -right-20 top-10 h-[550px] w-[550px] rounded-full bg-[#B8734E]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          
          {/* LEFT COLUMN: Real Website Content (HTML / CSS) */}
          <div className="flex flex-col justify-center lg:col-span-6 xl:col-span-6 z-10">
            
            {/* Eyebrow & Decorative ink lines */}
            <div className="flex items-center gap-3">
              <div className="inline-block border-b-2 border-[#B8734E] pb-1.5">
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.24em] text-[#14243A]">
                  PREMIUM STICKER PRINTING SERVICES
                </span>
              </div>
              
              {/* Subtle decorative burst marks resembling the reference design */}
              <svg
                className="h-5 w-5 sm:h-6 sm:w-6 text-[#14243A] shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="7" y1="18" x2="4" y2="10" />
                <line x1="12" y1="18" x2="12" y2="8" />
                <line x1="17" y1="18" x2="20" y2="10" />
              </svg>
            </div>

            {/* Main Heading */}
            <h1 className="mt-6 font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] xl:text-[4.85rem] font-bold tracking-tight leading-[1.06] text-[#14243A]">
              <span>Custom Stickers</span>
              <span className="block text-[#B8734E] mt-1 sm:mt-1.5">That Stick.</span>
            </h1>

            {/* Description */}
            <p className="mt-5 sm:mt-6 text-base sm:text-lg lg:text-xl font-normal leading-relaxed text-[#4A5568] max-w-xl">
              High-quality, waterproof and vibrant stickers for brands, businesses and personal use.
            </p>

            {/* Functional Call-To-Action Buttons */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 sm:gap-5">
              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#14243A] px-7 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold text-white shadow-[0_12px_28px_-10px_rgba(20,36,58,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B8734E] hover:shadow-[0_16px_32px_-10px_rgba(184,115,78,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14243A]"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/request-a-quote"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-[#B8734E] bg-white/70 px-6 py-3 sm:px-7 sm:py-3.5 text-sm sm:text-base font-semibold text-[#14243A] backdrop-blur-xs shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#14243A] hover:bg-[#EEEAE2] hover:text-[#14243A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8734E]"
              >
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-[#B8734E] text-white transition-colors duration-300 group-hover:bg-[#14243A]">
                  <Play className="h-3 w-3 fill-current ml-0.5" />
                </span>
                <span>Request a Quote</span>
              </Link>
            </div>

            {/* Desktop Feature Items - 4 in a row with clean vertical dividers */}
            <div className="hidden lg:grid grid-cols-4 divide-x divide-[#DED8CE] items-center pt-8 mt-12 border-t border-[#DED8CE]">
              {features.map((feature, idx) => (
                <div
                  key={feature.label}
                  className={`flex items-center gap-2.5 ${
                    idx === 0 ? "pr-3 xl:pr-4" : idx === features.length - 1 ? "pl-3 xl:pl-4" : "px-3 xl:px-4"
                  }`}
                >
                  <feature.icon className="h-5 w-5 shrink-0 text-[#14243A]" strokeWidth={1.75} />
                  <span className="text-xs xl:text-sm font-medium text-[#14243A] leading-snug">
                    {feature.label}
                  </span>
                </div>
              ))}
            </div>

          </div>

          {/* RIGHT COLUMN: Product Photography (Sized to match Hero height) */}
          <div className="relative lg:col-span-6 xl:col-span-6 flex items-center justify-center lg:justify-end self-stretch">
            {/* Subtle soft backdrop radial glow */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] lg:h-[500px] lg:w-[500px] rounded-full bg-gradient-to-tr from-[#EEEAE2]/80 via-[#FAF8F3] to-[#B8734E]/10 blur-2xl" />
            </div>

            <div className="relative w-full h-[360px] sm:h-[460px] md:h-[540px] lg:h-[620px] xl:h-[680px] flex items-center justify-center lg:justify-end">
              <Image
                src="/stickers/hero-stickers.png"
                alt="Custom printed die-cut stickers and sticker rolls with hand peeling sticker"
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
                className="object-contain object-center lg:object-right drop-shadow-[0_20px_35px_rgba(20,36,58,0.14)] transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* MOBILE / TABLET FEATURE ITEMS: Compact 2x2 grid below the product image */}
          <div className="col-span-1 lg:hidden pt-4 border-t border-[#DED8CE]">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {features.map((feature) => (
                <div
                  key={feature.label}
                  className="flex items-center gap-2.5 rounded-xl bg-[#EEEAE2]/60 p-3 border border-[#DED8CE]/60"
                >
                  <feature.icon className="h-4 w-4 shrink-0 text-[#B8734E]" strokeWidth={2} />
                  <span className="text-xs font-semibold text-[#14243A] leading-tight">
                    {feature.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
