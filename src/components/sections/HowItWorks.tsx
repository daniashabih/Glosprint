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
    <section className="bg-[#FAF8F3] py-20 md:py-28 border-b border-[#DED8CE]" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#B8734E]/60 sm:w-16" />
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#B8734E]">
              Seamless Experience
            </span>
            <span className="h-px w-12 bg-[#B8734E]/60 sm:w-16" />
          </div>

          <h2 className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl font-light text-[#14243A] tracking-tight leading-tight">
            How It <span className="font-normal text-[#B8734E]">Works.</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#626B75] leading-relaxed">
            Our streamlined four-step workflow guarantees effortless ordering, rigorous prepress quality checks, and dependable turnaround.
          </p>
        </div>

        {/* 4-Step Process Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {fourSteps.map((step, idx) => (
            <div
              key={step.number}
              className="group relative flex flex-col justify-between p-8 rounded-2xl bg-[#FFFFFF] border border-[#DED8CE] transition-all duration-300 hover:bg-[#EEEAE2] hover:border-[#B8734E] hover:shadow-[0_20px_40px_-20px_rgba(20,36,58,0.18)]"
            >
              <div>
                {/* Step Top Bar */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#FAF8F3] border border-[#B8734E]/40 flex items-center justify-center text-[#B8734E] transition-colors group-hover:bg-[#B8734E] group-hover:text-white shadow-2xs">
                    <step.icon className="w-6 h-6" strokeWidth={1.75} />
                  </div>
                  <span className="font-serif text-3xl font-light text-[#DED8CE] group-hover:text-[#B8734E] transition-colors">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-medium text-[#14243A] transition-colors group-hover:text-[#B8734E]">
                  {step.title}
                </h3>

                <p className="mt-1 text-xs font-semibold text-[#B8734E] uppercase tracking-wider">
                  {step.tagline}
                </p>

                <p className="mt-3 text-sm text-[#626B75] leading-relaxed font-light">
                  {step.description}
                </p>
              </div>

              {/* Step indicator footer */}
              <div className="mt-6 pt-4 border-t border-[#DED8CE]/60 flex items-center gap-2 text-xs font-semibold text-[#14243A]">
                <span className="w-2 h-2 rounded-full bg-[#B8734E]" />
                <span>Step {idx + 1} of 4</span>
              </div>
            </div>
          ))}
        </div>

        {/* Action Bar */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#EEEAE2] border border-[#DED8CE] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-serif text-lg sm:text-xl font-medium text-[#14243A]">
              Have Files Ready for Print?
            </h4>
            <p className="text-xs sm:text-sm text-[#626B75]">
              Upload your vector artwork or design files now. We will provide a free file audit and quotation within 2 hours.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/request-a-quote"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#14243A] hover:bg-[#B8734E] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
