import Link from "next/link";
import { Layers, FileUp, CheckCircle, Truck, ArrowRight } from "lucide-react";

interface WorkflowStep {
  number: string;
  title: string;
  tagline: string;
  description: string;
  icon: typeof Layers;
}

const fourSteps: WorkflowStep[] = [
  {
    number: "01",
    title: "Choose Your Product",
    tagline: "Explore categories & specifications",
    description: "Select from custom stickers, luxury business cards, rigid packaging, or corporate collateral with tailored sizes and finishing options.",
    icon: Layers,
  },
  {
    number: "02",
    title: "Share Your Design",
    tagline: "Upload artwork or brief our designers",
    description: "Submit your vector files (PDF, AI, PSD, EPS) or share your brand assets. Our prepress team reviews resolution, bleeds, and color profiles.",
    icon: FileUp,
  },
  {
    number: "03",
    title: "Approve Your Artwork",
    tagline: "Complimentary digital or physical proof",
    description: "Review a high-resolution digital proof with realistic foil, emboss, and cut-line previews to guarantee 100% precision before production.",
    icon: CheckCircle,
  },
  {
    number: "04",
    title: "Print and Deliver",
    tagline: "Precision press run & express UAE dispatch",
    description: "Crafted on Heidelberg offset and high-speed digital presses, hand-inspected for perfection, and delivered to your doorstep in Dubai and UAE.",
    icon: Truck,
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#050505] py-14 sm:py-20 md:py-28 border-b border-[#27272A]" id="how-it-works">
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 sm:w-12 bg-[#D4AF37]/60 md:w-16" />
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] sm:tracking-[0.28em] text-[#D4AF37]">
              Seamless Experience
            </span>
            <span className="h-px w-8 sm:w-12 bg-[#D4AF37]/60 md:w-16" />
          </div>

          <h2 className="mt-4 font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            How It <span className="font-normal text-[#D4AF37]">Works.</span>
          </h2>

          <p className="mt-3 sm:mt-4 text-xs xs:text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            Our streamlined four-step workflow guarantees effortless ordering, rigorous prepress quality checks, and dependable turnaround.
          </p>
        </div>

        {/* 4-Step Process Grid */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8 relative">
          {fourSteps.map((step, idx) => (
            <div
              key={step.number}
              className="group relative flex flex-col justify-between p-5 sm:p-6 lg:p-8 rounded-2xl bg-[#141416] border border-[#27272A] transition-all duration-300 hover:bg-[#0D0D10] hover:border-[#D4AF37] hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.18)]"
            >
              <div>
                {/* Step Top Bar */}
                <div className="flex items-center justify-between mb-5 sm:mb-6">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#050505] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] transition-colors group-hover:bg-[#D4AF37] group-hover:text-white shadow-2xs shrink-0">
                    <step.icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.75} />
                  </div>
                  <span className="font-serif text-2xl sm:text-3xl font-light text-[#DED8CE] group-hover:text-[#D4AF37] transition-colors">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-medium text-white transition-colors group-hover:text-[#D4AF37]">
                  {step.title}
                </h3>

                <p className="mt-1 text-[11px] sm:text-xs font-semibold text-[#D4AF37] uppercase tracking-wider">
                  {step.tagline}
                </p>

                <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed font-light">
                  {step.description}
                </p>
              </div>

              {/* Step indicator footer */}
              <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-[#27272A]/60 flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-white">
                <span className="w-2 h-2 rounded-full bg-[#D4AF37] shrink-0" />
                <span>Step {idx + 1} of 4</span>
              </div>
            </div>
          ))}
        </div>

        {/* Action Bar */}
        <div className="mt-10 sm:mt-14 p-5 sm:p-7 md:p-8 rounded-2xl bg-[#0D0D10] border border-[#27272A] flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-serif text-lg sm:text-xl font-medium text-white">
              Have Files Ready for Print?
            </h4>
            <p className="text-xs sm:text-sm text-[#A1A1AA]">
              Upload your vector artwork or design files now. We will provide a free file audit and quotation within 2 hours.
            </p>
          </div>

          <div className="w-full md:w-auto flex justify-center md:justify-end shrink-0">
            <Link
              href="/request-a-quote"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#18181B] hover:bg-[#D4AF37] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm min-h-[46px]"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
