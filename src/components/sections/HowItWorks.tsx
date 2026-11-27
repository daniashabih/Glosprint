import { FileText, Layers, FileCheck, Truck, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";

export const creativeProcess = [
  {
    step: "01",
    title: "Share Your Design",
    description:
      "Upload your artwork file, vector logo, or creative illustration in any format (AI, PDF, PSD, PNG, SVG).",
    detail:
      "Our prepress design engineers inspect your file for resolution, bleed requirements, color boundaries, and custom cutline precision.",
    icon: FileText,
  },
  {
    step: "02",
    title: "Choose Material and Finish",
    description:
      "Select the ideal sticker substrate, adhesive performance, and surface lamination for your application.",
    detail:
      "Choose from premium weatherproof vinyl, iridescent holographic film, clear BOPP, or continuous rolls with glossy UV or soft-touch matte protective finishes.",
    icon: Layers,
  },
  {
    step: "03",
    title: "Approve Your Artwork",
    description:
      "Review and confirm an exact digital die-line proof before anything is sent to our press floor.",
    detail:
      "We generate a detailed digital mockup outlining exact cut paths, dimensions, and color profiles so you have 100% confidence before production.",
    icon: FileCheck,
  },
  {
    step: "04",
    title: "We Print and Deliver",
    description:
      "Precision printed on high-definition digital presses and delivered directly to your door across Dubai & the UAE.",
    detail:
      "Crafted with optical laser precision, individually inspected for quality, and dispatched with fast door-to-door courier tracking.",
    icon: Truck,
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 md:py-28 bg-[#EEEAE2] border-b border-[#DED8CE]" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#B8734E]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#B8734E]">
            <Sparkles className="w-3.5 h-3.5 text-[#B8734E]" />
            <span>Seamless Production Workflow</span>
          </div>

          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#14243A] leading-tight">
            Our Creative Process
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#626B75] font-light leading-relaxed">
            From initial artwork upload to doorstep delivery in the UAE, our 4-step creative process guarantees precision, speed, and zero surprises.
          </p>
        </div>

        {/* 4 Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-14">
          {creativeProcess.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white border border-[#DED8CE] rounded-2xl p-7 flex flex-col justify-between space-y-5 transition-all duration-300 hover:bg-[#FAF8F3] hover:shadow-xl hover:border-[#B8734E] relative group"
              >
                {/* Step Indicator Header */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-[#EEEAE2] border border-[#DED8CE] flex items-center justify-center text-[#B8734E] group-hover:bg-[#14243A] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-3xl font-serif font-light text-[#DED8CE] group-hover:text-[#B8734E]/60 transition-colors">
                    {item.step}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-xl font-serif font-medium text-[#14243A] group-hover:text-[#B8734E] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#626B75] leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#DED8CE] text-xs text-[#626B75] font-light leading-relaxed">
                  {item.detail}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-14 p-6 sm:p-8 bg-white border border-[#DED8CE] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-serif font-medium text-[#14243A]">
              Have your design ready to print?
            </h4>
            <p className="text-xs sm:text-sm text-[#626B75] font-light">
              Send us your artwork today and receive your digital cutline proof within hours.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/request-a-quote?service=Custom%20Sticker%20Printing"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#14243A] hover:bg-[#B8734E] text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 rounded-full shadow-md hover:-translate-y-0.5"
            >
              <span>Get Your Custom Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}