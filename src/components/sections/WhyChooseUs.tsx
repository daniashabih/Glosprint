import { ShieldCheck, Palette, Sparkles, Layers, Users, Zap, CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { whyChooseGlosprint, keyStats } from "@/data/home";

export default function WhyChooseUs() {
  const iconMap: Record<string, React.ReactNode> = {
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-[#B8734E]" />,
    Palette: <Palette className="w-6 h-6 text-[#B8734E]" />,
    Sparkles: <Sparkles className="w-6 h-6 text-[#B8734E]" />,
    Layers: <Layers className="w-6 h-6 text-[#B8734E]" />,
    Users: <Users className="w-6 h-6 text-[#B8734E]" />,
    Zap: <Zap className="w-6 h-6 text-[#B8734E]" />,
  };

  return (
    <section className="py-20 md:py-28 bg-[#FAF8F3] border-b border-[#DED8CE]" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEEAE2] border border-[#B8734E]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#B8734E]">
            <Sparkles className="w-3.5 h-3.5 text-[#B8734E]" />
            <span>The Glosprint Advantage</span>
          </div>

          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#14243A] leading-tight">
            Why Choose Glosprint?
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#626B75] font-light leading-relaxed">
            Combining state-of-the-art digital press technology with Swiss optical die-cutting, we produce stickers and branded print products that exceed Dubai's highest corporate standards.
          </p>
        </div>

        {/* 6 Key Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChooseGlosprint.map((pillar) => (
            <div
              key={pillar.title}
              className="p-8 bg-white border border-[#DED8CE] rounded-2xl transition-all duration-300 hover:bg-[#EEEAE2] hover:border-[#B8734E] hover:shadow-xl space-y-4 group"
            >
              <div className="w-13 h-13 rounded-xl bg-[#EEEAE2] border border-[#B8734E]/30 flex items-center justify-center group-hover:bg-[#14243A] transition-colors">
                {iconMap[pillar.icon] || <ShieldCheck className="w-6 h-6 text-[#B8734E]" />}
              </div>

              <h3 className="text-xl font-medium text-[#14243A] font-serif group-hover:text-[#B8734E] transition-colors">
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
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#14243A]">
                {stat.label}
              </p>
              <p className="text-[11px] sm:text-xs text-[#626B75]">
                {stat.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}