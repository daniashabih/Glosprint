import { ShieldCheck, Cpu, Sparkles, Zap, Leaf, Users } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { whyChooseGlosprint, keyStats } from "@/data/home";

export default function WhyChooseUs() {
  const iconMap: Record<string, React.ReactNode> = {
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-[#B8734E]" />,
    Cpu: <Cpu className="w-6 h-6 text-[#B8734E]" />,
    Sparkles: <Sparkles className="w-6 h-6 text-[#B8734E]" />,
    Zap: <Zap className="w-6 h-6 text-[#B8734E]" />,
    Leaf: <Leaf className="w-6 h-6 text-[#B8734E]" />,
    Users: <Users className="w-6 h-6 text-[#B8734E]" />,
  };

  return (
    <section className="py-20 md:py-28 bg-[#EEEAE2] border-b border-[#DED8CE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          overline="The GLOSPRINT Distinction"
          title="Why Dubai's Premier Brands Trust Us"
          description="We unite uncompromising German press engineering with bespoke European artisanal hand-finishing to deliver print work that demands respect."
        />

        {/* 6 Key Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChooseGlosprint.map((pillar) => (
            <div
              key={pillar.title}
              className="p-8 bg-[#FFFFFF] border border-[#DED8CE] rounded-xs transition-all duration-300 hover:bg-[#EEEAE2] hover:border-[#B8734E] hover:shadow-xl space-y-4"
            >
              <div className="w-12 h-12 rounded-xs bg-[#EEEAE2] border border-[#B8734E]/30 flex items-center justify-center">
                {iconMap[pillar.icon]}
              </div>

              <h3 className="text-xl font-medium text-[#14243A] font-serif">
                {pillar.title}
              </h3>

              <p className="text-sm text-[#626B75] leading-relaxed font-light">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quantitative Benchmark Stats */}
        <div className="mt-16 pt-12 border-t border-[#DED8CE] grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {keyStats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#14243A] font-serif tracking-tight">
                <span className="text-[#B8734E]">{stat.value}</span>
              </p>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#14243A]">
                {stat.label}
              </p>
              <p className="text-xs text-[#626B75]">
                {stat.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
