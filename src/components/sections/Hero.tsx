import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Gem, Palette, Play, Zap } from "lucide-react";

const features = [
  { icon: Gem, label: "Premium Quality" },
  { icon: Zap, label: "Fast Turnaround" },
  { icon: Palette, label: "Full Color Printing" },
  { icon: BadgeCheck, label: "Affordable Prices" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FAF8F3] border-b border-[#DED8CE]">
      {/* Warm ambient glow */}
      <div className="pointer-events-none absolute -left-48 top-1/4 h-[520px] w-[520px] rounded-full bg-[#B8734E]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-[1500px]">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-[1.02fr_0.98fr]">
          {/* Left: Headline & Actions */}
          <div className="flex flex-col justify-center px-4 pb-14 pt-10 sm:px-6 lg:py-20 lg:pl-8 lg:pr-12 xl:pl-16">
            <div className="max-w-xl">
              <p className="inline-block border-b border-[#B8734E]/60 pb-2.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#14243A] sm:text-xs">
                Premium Sticker Printing Services
              </p>

              <h1 className="mt-7 font-serif text-[2.85rem] font-semibold leading-[1.02] tracking-tight text-[#14243A] sm:text-6xl lg:text-7xl xl:text-[5.2rem]">
                Custom Stickers
                <span className="mt-1 block text-[#B8734E]">That Stick</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-relaxed text-[#4F5A66] sm:text-lg">
                High-quality, waterproof and vibrant stickers for brands, businesses and personal use.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#14243A] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-16px_rgba(20,36,58,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B8734E]"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#B8734E]/70 px-7 py-3.5 text-sm font-semibold text-[#14243A] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B8734E] hover:text-[#B8734E]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#B8734E]/70">
                    <Play className="h-2.5 w-2.5 fill-current" />
                  </span>
                  <span>View Portfolio</span>
                </Link>
              </div>

              {/* Quality Highlights */}
              <div className="mt-10 grid grid-cols-2 gap-y-6 border-t border-[#DED8CE] pt-7 sm:grid-cols-4 sm:divide-x sm:divide-[#DED8CE]">
                {features.map((feature) => (
                  <div
                    key={feature.label}
                    className="flex items-center gap-2.5 sm:justify-center sm:px-3 lg:justify-start lg:px-0 lg:first:pl-0 lg:not-first:pl-4"
                  >
                    <feature.icon className="h-5 w-5 shrink-0 text-[#14243A]" strokeWidth={1.5} />
                    <span className="text-xs font-medium leading-snug text-[#14243A]">
                      {feature.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Sticker Photography */}
          <div className="relative min-h-[320px] overflow-hidden sm:min-h-[440px] lg:min-h-[640px] lg:rounded-l-[2.5rem]">
            <Image
              src="/stickers/6.jpg"
              alt="Glosprint custom printed vinyl stickers applied to bottles, packaging and laptops"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FAF8F3]/25 via-transparent to-transparent lg:from-[#FAF8F3]/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
