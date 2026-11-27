import { Info } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { testimonials } from "@/data/testimonials";

export default function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-[#FAF8F3] border-b border-[#DED8CE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          overline="Client Experiences"
          title="Endorsed by Dubai's Business Leaders"
          description="Read how our dedication to speed, paper craftsmanship, and color accuracy transforms corporate collateral across the UAE."
        />

        {/* Informative Sample Content Notice */}
        <div className="mb-10 max-w-xl mx-auto px-4 py-2.5 bg-[#FFFFFF] border border-[#DED8CE] rounded-xs flex items-center justify-center gap-2 text-xs text-[#626B75]">
          <Info className="w-3.5 h-3.5 text-[#B8734E] shrink-0" />
          <span>Note: The following entries represent illustrative client feedback profiles.</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
