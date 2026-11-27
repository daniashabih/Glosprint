"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, X, Diamond, Zap, Palette, ShieldCheck } from "lucide-react";

export default function Hero() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#FAF8F3] border-b border-[#DED8CE]">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute -left-48 top-1/4 h-[550px] w-[550px] rounded-full bg-[#B8734E]/10 blur-[150px]" />
      <div className="pointer-events-none absolute -right-36 top-10 h-[480px] w-[480px] rounded-full bg-[#14243A]/5 blur-[140px]" />

      {/* Main Banner Container */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#DED8CE] shadow-2xl bg-[#F8F5EE]">
          {/* Main Visual Image Banner matching Image 2 */}
          <div className="relative aspect-[1024/682] w-full">
            <Image
              src="/stickers/hero-banner.jpg"
              alt="Custom Stickers That Stick - Glosprint Premium Sticker Printing Services Dubai"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover select-none"
            />

            {/* Screen Reader Semantic HTML for SEO and Accessibility */}
            <div className="sr-only">
              <p>PREMIUM STICKER PRINTING SERVICES</p>
              <h1>
                Custom Stickers <span>That Stick.</span>
              </h1>
              <p>
                High-quality, waterproof and vibrant stickers for brands, businesses and personal use.
              </p>
              <ul>
                <li>Premium Quality</li>
                <li>Fast Turnaround</li>
                <li>Full Color Printing</li>
                <li>Affordable Prices</li>
              </ul>
            </div>

            {/* Desktop & Tablet Interactive Hotspots */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Explore Services Button Hotspot */}
              <Link
                href="/services/sticker-printing"
                aria-label="Explore Sticker Printing Services"
                className="pointer-events-auto absolute rounded-full transition-all duration-200 hover:ring-2 hover:ring-[#14243A]/40 hover:scale-[1.02] focus:outline-hidden focus:ring-4 focus:ring-[#14243A]/50"
                style={{
                  left: "2.15%",
                  top: "60.5%",
                  width: "18.8%",
                  height: "6.8%",
                }}
              >
                <span className="sr-only">Explore Services</span>
              </Link>

              {/* Watch Video Button Hotspot */}
              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                aria-label="Watch Sticker Showcase Video"
                className="pointer-events-auto absolute rounded-full transition-all duration-200 hover:ring-2 hover:ring-[#B8734E]/50 hover:scale-[1.02] cursor-pointer focus:outline-hidden focus:ring-4 focus:ring-[#B8734E]/50"
                style={{
                  left: "21.6%",
                  top: "60.5%",
                  width: "16.8%",
                  height: "6.8%",
                }}
              >
                <span className="sr-only">Watch Video</span>
              </button>

              {/* Bottom Features Hotspots */}
              <Link
                href="/services/sticker-printing#quality"
                aria-label="Learn about Premium Quality stickers"
                className="pointer-events-auto absolute rounded-md transition-opacity hover:opacity-80"
                style={{
                  left: "2.2%",
                  top: "74.0%",
                  width: "11.2%",
                  height: "5.5%",
                }}
              >
                <span className="sr-only">Premium Quality</span>
              </Link>

              <Link
                href="/services/sticker-printing#turnaround"
                aria-label="Fast 24-48h Turnaround in Dubai"
                className="pointer-events-auto absolute rounded-md transition-opacity hover:opacity-80"
                style={{
                  left: "14.5%",
                  top: "74.0%",
                  width: "11.5%",
                  height: "5.5%",
                }}
              >
                <span className="sr-only">Fast Turnaround</span>
              </Link>

              <Link
                href="/services/sticker-printing#color"
                aria-label="Full Color Printing and Pantone Matching"
                className="pointer-events-auto absolute rounded-md transition-opacity hover:opacity-80"
                style={{
                  left: "27.2%",
                  top: "74.0%",
                  width: "12.8%",
                  height: "5.5%",
                }}
              >
                <span className="sr-only">Full Color Printing</span>
              </Link>

              <Link
                href="/services/sticker-printing#pricing"
                aria-label="Affordable Prices and 0 MOQ"
                className="pointer-events-auto absolute rounded-md transition-opacity hover:opacity-80"
                style={{
                  left: "41.0%",
                  top: "74.0%",
                  width: "11.2%",
                  height: "5.5%",
                }}
              >
                <span className="sr-only">Affordable Prices</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile-Optimized Quick-Action Bar */}
        <div className="mt-4 sm:hidden flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/services/sticker-printing"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#14243A] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md active:scale-95 transition-transform"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setIsVideoOpen(true)}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#B8734E] bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#14243A] shadow-xs active:scale-95 transition-transform"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#B8734E] text-white">
                <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
              </span>
              <span>Watch Video</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#DED8CE] text-xs text-[#14243A]">
            <div className="flex items-center gap-1.5">
              <Diamond className="w-3.5 h-3.5 text-[#B8734E] shrink-0" />
              <span className="font-semibold">Premium Quality</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#B8734E] shrink-0" />
              <span className="font-semibold">Fast Turnaround</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-[#B8734E] shrink-0" />
              <span className="font-semibold">Full Color Printing</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B8734E] shrink-0" />
              <span className="font-semibold">Affordable Prices</span>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#14243A] shadow-2xl border border-white/10">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <h3 className="font-serif text-lg font-medium text-white">
                  Glosprint Atelier — Sticker Craftsmanship
                </h3>
                <p className="text-xs text-[#DED8CE]">
                  Precision die-cutting, waterproof vinyl & luxury roll printing in Dubai
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsVideoOpen(false)}
                className="rounded-full p-2 text-white/70 hover:bg-white/10 hover:text-white transition-colors"
                aria-label="Close video modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Video Player */}
            <div className="relative aspect-video w-full bg-black">
              <iframe
                className="h-full w-full"
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0"
                title="Glosprint Sticker Printing Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#0F1E36] px-6 py-4">
              <p className="text-xs text-[#DED8CE]">
                Ready to create custom stickers for your brand?
              </p>
              <Link
                href="/request-a-quote?service=Custom%20Sticker%20Printing"
                onClick={() => setIsVideoOpen(false)}
                className="inline-flex items-center gap-2 rounded-full bg-[#B8734E] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#A35E3B] transition-colors"
              >
                <span>Request a Custom Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
