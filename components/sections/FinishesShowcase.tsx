"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowRight, Eye } from "lucide-react";
import { premiumFinishes } from "@/data/finishes";
import SectionHeading from "@/components/ui/SectionHeading";

export default function FinishesShowcase() {
  const [selectedFinish, setSelectedFinish] = useState(premiumFinishes[0]);

  return (
    <section className="py-14 sm:py-20 md:py-28 bg-[#050505] border-b border-[#27272A] text-white overflow-hidden relative" id="finishes">
      {/* Decorative ambient background blur */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#D4AF37]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          overline="Artisanal Embellishment"
          title="The Haute-Couture Finishing Showcase"
          description="Transform ordinary cardstock into extraordinary sensory artifacts. Explore our tactile library of metallic foils, 3D relief, velvety laminations, and gilded edges."
        />

        {/* Interactive Finishes Gallery */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left: Interactive Highlight Card */}
          <div className="lg:col-span-5 bg-[#141416] border border-[#27272A] rounded-xs overflow-hidden shadow-xl flex flex-col justify-between">
            <div className="relative aspect-4/3 w-full bg-[#0D0D10] overflow-hidden">
              <Image
                src={selectedFinish.image}
                alt={`Luxury print finish: ${selectedFinish.name} by GLOSPRINT Dubai — ${selectedFinish.visualEffect}`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center transition-all duration-500"
              />
              <div className="absolute top-3 left-3 bg-[#050505]/90 backdrop-blur-xs text-[#D4AF37] text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-xs flex items-center gap-1.5 border border-[#D4AF37]/40 shadow-xs">
                <Sparkles className="w-3 h-3" />
                <span>Luxury Specification</span>
              </div>
            </div>

            <div className="p-5 sm:p-7 md:p-8 space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                  Selected Technique
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-light text-white">
                  {selectedFinish.name}
                </h3>
              </div>

              <p className="text-xs text-[#A1A1AA] font-light leading-relaxed">
                {selectedFinish.textureDescription}
              </p>

              <div className="space-y-2 pt-2 border-t border-[#27272A] text-xs">
                <div>
                  <span className="text-[#A1A1AA] font-light">Visual Effect: </span>
                  <span className="text-white font-medium">{selectedFinish.visualEffect}</span>
                </div>
                <div>
                  <span className="text-[#A1A1AA] font-light">Recommended For: </span>
                  <span className="text-white font-medium">{selectedFinish.bestFor}</span>
                </div>
                <div>
                  <span className="text-[#A1A1AA] font-light">Ideal Substrate: </span>
                  <span className="text-white font-medium">{selectedFinish.recommendedStock}</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href={`/request-a-quote?finishing=${encodeURIComponent(selectedFinish.name)}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37] hover:underline transition-colors"
                >
                  <span>Request a Quote With This Finish</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Selectable Finishing Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 min-[440px]:grid-cols-2 gap-3 sm:gap-4">
            {premiumFinishes.map((finish) => {
              const isSelected = selectedFinish.id === finish.id;
              return (
                <button
                  key={finish.id}
                  type="button"
                  onClick={() => setSelectedFinish(finish)}
                  className={`text-left p-3.5 sm:p-5 rounded-xs border transition-all duration-200 group flex flex-col justify-between space-y-3 cursor-pointer ${
                    isSelected
                      ? "bg-[#0D0D10] border-[#D4AF37] shadow-md ring-1 ring-[#D4AF37]"
                      : "bg-[#0D0D10] border-[#27272A] hover:bg-[#141416] hover:border-[#D4AF37]/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="w-3 h-3 rounded-full shrink-0 border border-white/20"
                      style={{ backgroundColor: finish.accentColor }}
                    />
                    <Eye
                      className={`w-3.5 h-3.5 transition-opacity ${
                        isSelected ? "text-[#D4AF37] opacity-100" : "text-[#A1A1AA] opacity-50 group-hover:opacity-100"
                      }`}
                    />
                  </div>

                  <div>
                    <h4
                      className={`text-sm font-medium font-serif transition-colors ${
                        isSelected ? "text-[#D4AF37]" : "text-white group-hover:text-[#D4AF37]"
                      }`}
                    >
                      {finish.name}
                    </h4>
                    <p className="text-[11px] text-[#A1A1AA] font-light line-clamp-2 mt-1 leading-snug">
                      {finish.visualEffect}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* View All Capabilities CTA */}
        <div className="mt-10 sm:mt-14 text-center">
          <Link
            href="/printing-capabilities"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 sm:px-6 py-3.5 bg-[#141416] border border-[#27272A] hover:bg-[#0D0D10] hover:border-[#D4AF37] hover:text-[#D4AF37] text-white text-[11px] sm:text-xs font-semibold uppercase tracking-wider sm:tracking-widest transition-all rounded-xs shadow-xs"
          >
            <span>Explore All 15 Printing & Finishing Capabilities</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
