import { ShieldCheck, Gem, Cpu, Sparkles, Clock, Headphones, CheckCircle2 } from "lucide-react";
import Link from "next/link";

interface WhyChooseItem {
  icon: typeof ShieldCheck;
  title: string;
  description: string;
  detail: string;
}

const whyChoosePillars: WhyChooseItem[] = [
  {
    icon: ShieldCheck,
    title: "Exceptional Print Quality",
    description: "Spectrophotometer-calibrated color profiles and high-density pigment inks ensure 100% Pantone accuracy across every batch.",
    detail: "ISO 12647-2 color standard certification",
  },
  {
    icon: Gem,
    title: "Premium Materials",
    description: "Sourced from premier European paper mills: 350-700 GSM cotton artboards, Italian textured linens, and heavy-duty cast vinyls.",
    detail: "FSC-certified sustainable forest substrates",
  },
  {
    icon: Cpu,
    title: "Advanced Printing Technology",
    description: "Powered by multi-color Heidelberg offset litho presses, high-definition digital presses, and Swiss digital flatbed cutters.",
    detail: "Micron-level registration & 2400 DPI sharpness",
  },
  {
    icon: Sparkles,
    title: "Custom Finishing Options",
    description: "Mastery of German hot foil stamping in 12 shades, raised 3D spot UV polymer, sculptural debossing, and painted edge gilding.",
    detail: "Multi-layered tactile surface embellishments",
  },
  {
    icon: Clock,
    title: "Reliable Turnaround",
    description: "Dependable 24 to 48-hour production in Dubai with express same-day dispatch available for urgent events and summit displays.",
    detail: "Dedicated courier delivery across all 7 UAE Emirates",
  },
  {
    icon: Headphones,
    title: "Professional Support",
    description: "Work directly with senior print consultants who review your vector cut lines, bleeds, and paper choices before press run.",
    detail: "Complimentary digital proofing within 2 hours",
  },
];

const benchmarkStats = [
  { value: "99.8%", label: "Color Accuracy", sublabel: "Delta-E < 1.5 Precision" },
  { value: "24-48h", label: "Express Turnaround", sublabel: "Dubai Doorstep Delivery" },
  { value: "15+", label: "Print Specialties", sublabel: "Offset, Digital, Packaging" },
  { value: "100%", label: "Satisfaction Guarantee", sublabel: "Prepress Quality Audit" },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#050505] py-20 md:py-28 border-b border-[#27272A]" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#D4AF37]/60 sm:w-16" />
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#D4AF37]">
              The Glosprint Standard
            </span>
            <span className="h-px w-12 bg-[#D4AF37]/60 sm:w-16" />
          </div>

          <h2 className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            Why Choose <span className="font-normal text-[#D4AF37]">Glosprint?</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            We unite German press engineering with bespoke European artisanal hand-finishing to deliver print work that demands respect.
          </p>
        </div>

        {/* 6 Key Pillars Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChoosePillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group p-8 bg-[#141416] border border-[#27272A] rounded-2xl transition-all duration-300 hover:bg-[#0D0D10] hover:border-[#D4AF37] hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.18)] space-y-4"
            >
              <div className="w-12 h-12 rounded-xl bg-[#050505] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] transition-colors group-hover:bg-[#D4AF37] group-hover:text-white shadow-2xs">
                <pillar.icon className="w-6 h-6" strokeWidth={1.75} />
              </div>

              <h3 className="text-xl font-serif font-medium text-white transition-colors group-hover:text-[#D4AF37]">
                {pillar.title}
              </h3>

              <p className="text-sm text-[#A1A1AA] leading-relaxed font-light">
                {pillar.description}
              </p>

              <div className="pt-3 border-t border-[#27272A]/60 flex items-center gap-2 text-xs font-medium text-white">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>{pillar.detail}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Benchmark Stats Strip */}
        <div className="mt-16 pt-12 border-t border-[#27272A] grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {benchmarkStats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="text-3xl sm:text-4xl lg:text-5xl font-light text-white font-serif tracking-tight">
                <span className="text-[#D4AF37] font-normal">{stat.value}</span>
              </p>
              <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                {stat.label}
              </p>
              <p className="text-[11px] sm:text-xs text-[#A1A1AA]">
                {stat.sublabel}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
