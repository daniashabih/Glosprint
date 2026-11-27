import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Zap, Scissors, Droplets } from "lucide-react";

const heroPillars = [
  { icon: Scissors, label: "Precision Die-Cut", sub: "Any custom shape" },
  { icon: Droplets, label: "100% Waterproof", sub: "Weather & oil proof" },
  { icon: Sparkles, label: "Vibrant Full Color", sub: "Rich Pantone fidelity" },
  { icon: Zap, label: "Fast UAE Delivery", sub: "24-48h express turnaround" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FAF8F3] border-b border-[#DED8CE]">
      {/* Warm luxury ambient glow */}
      <div className="pointer-events-none absolute -left-48 top-1/4 h-[550px] w-[550px] rounded-full bg-[#B8734E]/10 blur-[150px]" />
      <div className="pointer-events-none absolute -right-36 top-10 h-[480px] w-[480px] rounded-full bg-[#14243A]/5 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Headline, Copy & CTAs */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center">
            {/* Small label */}
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#B8734E]/30 bg-[#EEEAE2] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#14243A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B8734E]" />
              <span>PREMIUM CUSTOM STICKER PRINTING</span>
            </div>

            {/* Main Heading */}
            <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#14243A] leading-[1.08]">
              Custom Stickers <br />
              <span className="font-normal text-[#B8734E]">That Stick.</span>
            </h1>

            {/* Supporting Text */}
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#626B75] font-light max-w-xl">
              Bring your ideas to life with premium-quality custom stickers. From vibrant die-cut designs to durable waterproof labels, we create stickers that make your brand unforgettable.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                href="/services/sticker-printing"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#14243A] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-[0_14px_30px_-16px_rgba(20,36,58,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B8734E]"
              >
                <span>Explore Sticker Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/request-a-quote?service=Custom%20Sticker%20Printing"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B8734E] bg-white/70 px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#14243A] backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B8734E] hover:bg-[#EEEAE2] hover:text-[#B8734E]"
              >
                <span>Request a Custom Quote</span>
              </Link>
            </div>

            {/* Feature Highlights Grid */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#DED8CE] pt-7 sm:grid-cols-4">
              {heroPillars.map((item) => (
                <div key={item.label} className="flex flex-col space-y-1">
                  <div className="flex items-center gap-2">
                    <item.icon className="h-4 w-4 text-[#B8734E] shrink-0" strokeWidth={1.8} />
                    <span className="text-xs font-semibold text-[#14243A] leading-tight">
                      {item.label}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#626B75] leading-snug">
                    {item.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Hero Product Photograph */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="relative mx-auto max-w-[580px] lg:max-w-none">
              {/* Decorative Frame Glow */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#B8734E]/20 via-[#14243A]/10 to-transparent blur-xl opacity-70" />

              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#DED8CE] bg-white shadow-2xl">
                {/* Large high-quality product photograph */}
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/stickers/hero-stickers.jpg"
                    alt="Premium custom stickers collection featuring mountain and sunrise roll labels, astronaut die-cut sticker, palm tree decal, Coffee Time sticker, and a hand peeling a sticker"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14243A]/40 via-transparent to-transparent opacity-60" />
                </div>

                {/* Floating Bottom Badge / Caption */}
                <div className="p-4 sm:p-5 bg-white border-t border-[#DED8CE] flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#14243A]">
                      Die-Cut • Waterproof Vinyl • Roll Labels
                    </p>
                    <p className="text-[11px] text-[#626B75]">
                      Hand-peeled precision kiss-cut backing • Dubai Atelier
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EEEAE2] border border-[#B8734E]/40 text-[#B8734E] text-[11px] font-semibold shrink-0">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>0 MOQ Available</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}