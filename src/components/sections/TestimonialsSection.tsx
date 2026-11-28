import { testimonials } from "@/data/testimonials";
import { Star, Quote } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-[#FAF8F3] border-b border-[#DED8CE]" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#B8734E]/60 sm:w-16" />
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#B8734E]">
              Client Testimonials
            </span>
            <span className="h-px w-12 bg-[#B8734E]/60 sm:w-16" />
          </div>

          <h2 className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl font-light text-[#14243A] tracking-tight leading-tight">
            Endorsed by <span className="font-normal text-[#B8734E]">Dubai&apos;s Business Leaders</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#626B75] leading-relaxed">
            Read how our dedication to speed, paper craftsmanship, and color accuracy transforms corporate collateral across the UAE.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-[#FFFFFF] p-8 sm:p-10 border border-[#DED8CE] rounded-2xl relative flex flex-col justify-between space-y-6 hover:bg-[#EEEAE2] hover:border-[#B8734E] transition-all duration-300 hover:shadow-[0_20px_40px_-20px_rgba(20,36,58,0.15)] group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#B8734E] text-[#B8734E]" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#B8734E]/30 group-hover:text-[#B8734E]/50 transition-colors" />
                </div>

                <p className="text-base sm:text-lg text-[#14243A] font-light leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="pt-5 border-t border-[#DED8CE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm sm:text-base font-serif font-semibold text-[#14243A]">
                    {t.author}
                  </h4>
                  <p className="text-xs text-[#626B75]">
                    {t.position},{" "}
                    <span className="font-semibold text-[#14243A]">{t.company}</span>
                  </p>
                </div>

                <span className="text-[11px] text-[#B8734E] font-semibold uppercase tracking-wider bg-[#FAF8F3] px-3 py-1 rounded-full border border-[#DED8CE] shrink-0 self-start sm:self-auto">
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
