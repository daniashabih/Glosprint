import { testimonials } from "@/data/testimonials";
import { Star, Quote } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section className="py-14 sm:py-20 md:py-28 bg-[#050505] border-b border-[#27272A]" id="testimonials">
      <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 sm:w-12 bg-[#D4AF37]/60 md:w-16" />
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] sm:tracking-[0.28em] text-[#D4AF37]">
              Client Testimonials
            </span>
            <span className="h-px w-8 sm:w-12 bg-[#D4AF37]/60 md:w-16" />
          </div>

          <h2 className="mt-4 font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            Endorsed by <span className="font-normal text-[#D4AF37]">Dubai&apos;s Business Leaders</span>
          </h2>

          <p className="mt-3 sm:mt-4 text-xs xs:text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            Read how our dedication to speed, paper craftsmanship, and color accuracy transforms corporate collateral across the UAE.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-[#141416] p-5 sm:p-8 lg:p-10 border border-[#27272A] rounded-2xl relative flex flex-col justify-between space-y-6 hover:bg-[#0D0D10] hover:border-[#D4AF37] transition-all duration-300 hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.15)] group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  <Quote className="w-7 h-7 sm:w-8 sm:h-8 text-[#D4AF37]/30 group-hover:text-[#D4AF37]/50 transition-colors shrink-0" />
                </div>

                <p className="text-sm xs:text-base sm:text-lg text-white font-light leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="pt-5 border-t border-[#27272A] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm sm:text-base font-serif font-semibold text-white">
                    {t.author}
                  </h4>
                  <p className="text-xs text-[#A1A1AA]">
                    {t.position},{" "}
                    <span className="font-semibold text-white">{t.company}</span>
                  </p>
                </div>

                <span className="text-[10px] sm:text-[11px] text-[#D4AF37] font-semibold uppercase tracking-wider bg-[#050505] px-3 py-1 rounded-full border border-[#27272A] shrink-0 self-start sm:self-auto">
                  {t.industry}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
