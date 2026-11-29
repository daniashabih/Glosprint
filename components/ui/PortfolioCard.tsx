import Image from "next/image";
import Link from "next/link";
import { Sparkles, Layers, ArrowRight } from "lucide-react";
import { PortfolioItem } from "@/types";

interface PortfolioCardProps {
  item: PortfolioItem;
}

export default function PortfolioCard({ item }: PortfolioCardProps) {
  return (
    <div className="group flex flex-col bg-[#141416] border border-[#27272A] rounded-xs overflow-hidden transition-all duration-300 hover:bg-[#0D0D10] hover:border-[#D4AF37] hover:shadow-xl">
      {/* Image Preview Container */}
      <div className="relative aspect-16/10 overflow-hidden bg-[#0D0D10]">
        <Image
          src={item.image}
          alt={`${item.title} printed by GLOSPRINT Dubai — ${item.category}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-[#050505]/90 backdrop-blur-xs text-[11px] font-semibold uppercase tracking-wider text-white rounded-xs border border-[#27272A]">
            {item.category}
          </span>
          {item.isDemonstration && (
            <span className="px-2.5 py-1 bg-[#0D0D10]/90 backdrop-blur-xs text-[10px] uppercase tracking-wider text-[#A1A1AA] rounded-xs border border-[#27272A]">
              Studio Concept
            </span>
          )}
        </div>
      </div>

      {/* Details Container */}
      <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
            {item.clientType}
          </p>
          <h3 className="text-xl font-medium text-white group-hover:text-[#D4AF37] transition-colors font-serif leading-snug">
            {item.title}
          </h3>
          <p className="text-sm text-[#A1A1AA] leading-relaxed font-light">
            {item.description}
          </p>
        </div>

        {/* Technical Stock & Embellishments */}
        <div className="pt-4 border-t border-[#27272A] space-y-3">
          <div className="flex items-start gap-2 text-xs text-[#A1A1AA] font-light">
            <Layers className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white font-medium">Stock:</strong> {item.paperStock}
            </span>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA] mb-1.5 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              <span>Embellishments</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {item.finishes.map((finish) => (
                <span
                  key={finish}
                  className="text-xs px-2.5 py-1 bg-[#0D0D10] border border-[#27272A] text-[#A1A1AA] rounded-xs"
                >
                  {finish}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <Link
            href={`/request-a-quote?product=${encodeURIComponent(item.title)}`}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 border border-[#27272A] hover:border-[#D4AF37] hover:text-[#D4AF37] text-white text-xs font-semibold uppercase tracking-wider transition-colors rounded-xs bg-[#0D0D10] hover:bg-[#0D0D10]"
          >
            <span>Request Similar Specifications</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
