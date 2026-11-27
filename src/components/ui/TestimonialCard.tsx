import { Star, Quote } from "lucide-react";
import { Testimonial } from "@/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-[#FFFFFF] p-8 sm:p-10 border border-[#DED8CE] rounded-xs relative flex flex-col justify-between space-y-6 hover:bg-[#EEEAE2] hover:border-[#B8734E] transition-all duration-300 hover:shadow-xl">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#B8734E] text-[#B8734E]" />
            ))}
          </div>
          <Quote className="w-8 h-8 text-[#B8734E]/30" />
        </div>

        <p className="text-base text-[#626B75] italic font-light leading-relaxed">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>

      <div className="pt-4 border-t border-[#DED8CE] flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-[#14243A]">
            {testimonial.author}
          </h4>
          <p className="text-xs text-[#626B75]">
            {testimonial.position},{" "}
            <span className="font-medium text-[#14243A]">{testimonial.company}</span>
          </p>
        </div>

        <span className="text-[11px] text-[#B8734E] font-medium uppercase tracking-wider bg-[#EEEAE2] px-2.5 py-1 rounded-xs border border-[#DED8CE]">
          {testimonial.industry}
        </span>
      </div>
    </div>
  );
}
