import { Star, Quote } from "lucide-react";
import { Testimonial } from "@/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-[#141416] p-8 sm:p-10 border border-[#27272A] rounded-xs relative flex flex-col justify-between space-y-6 hover:bg-[#0D0D10] hover:border-[#D4AF37] transition-all duration-300 hover:shadow-xl">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
            ))}
          </div>
          <Quote className="w-8 h-8 text-[#D4AF37]/30" />
        </div>

        <p className="text-base text-[#A1A1AA] italic font-light leading-relaxed">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>

      <div className="pt-4 border-t border-[#27272A] flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-white">
            {testimonial.author}
          </h4>
          <p className="text-xs text-[#A1A1AA]">
            {testimonial.position},{" "}
            <span className="font-medium text-white">{testimonial.company}</span>
          </p>
        </div>

        <span className="text-[11px] text-[#D4AF37] font-medium uppercase tracking-wider bg-[#0D0D10] px-2.5 py-1 rounded-xs border border-[#27272A]">
          {testimonial.industry}
        </span>
      </div>
    </div>
  );
}
