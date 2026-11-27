import Image from "next/image";
import Link from "next/link";
import { Sparkles, Layers, ArrowRight } from "lucide-react";
import { PortfolioItem } from "@/types";

interface PortfolioCardProps {
  item: PortfolioItem;
}

export default function PortfolioCard({ item }: PortfolioCardProps) {
  return (
    <div className="group flex flex-col bg-[#FFFFFF] border border-[#DED8CE] rounded-xs overflow-hidden transition-all duration-300 hover:bg-[#EEEAE2] hover:border-[#B8734E] hover:shadow-xl">
      {/* Image Preview Container */}
      <div className="relative aspect-16/10 overflow-hidden bg-[#EEEAE2]">
        <Image
          src={item.image}
          alt={`${item.title} — GLOSPRINT Dubai`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14243A]/85 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-[#FAF8F3]/90 backdrop-blur-xs text-[11px] font-semibold uppercase tracking-wider text-[#14243A] rounded-xs border border-[#DED8CE]">
            {item.category}
          </span>
          {item.isDemonstration && (
            <span className="px-2.5 py-1 bg-[#EEEAE2]/90 backdrop-blur-xs text-[10px] uppercase tracking-wider text-[#626B75] rounded-xs border border-[#DED8CE]">
              Studio Concept
            </span>
          )}
        </div>
      </div>

      {/* Details Container */}
      <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B8734E]">
            {item.clientType}
          </p>
          <h3 className="text-xl font-medium text-[#14243A] group-hover:text-[#B8734E] transition-colors font-serif leading-snug">
            {item.title}
          </h3>
          <p className="text-sm text-[#626B75] leading-relaxed font-light">
            {item.description}
          </p>
        </div>

        {/* Technical Stock & Embellishments */}
        <div className="pt-4 border-t border-[#DED8CE] space-y-3">
          <div className="flex items-start gap-2 text-xs text-[#626B75] font-light">
            <Layers className="w-3.5 h-3.5 text-[#B8734E] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#14243A] font-medium">Stock:</strong> {item.paperStock}
            </span>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#626B75] mb-1.5 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#B8734E]" />
              <span>Embellishments</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {item.finishes.map((finish) => (
                <span
                  key={finish}
                  className="text-xs px-2.5 py-1 bg-[#EEEAE2] border border-[#DED8CE] text-[#626B75] rounded-xs"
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
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 border border-[#DED8CE] hover:border-[#B8734E] hover:text-[#B8734E] text-[#14243A] text-xs font-semibold uppercase tracking-wider transition-colors rounded-xs bg-[#EEEAE2] hover:bg-[#EEEAE2]"
          >
            <span>Request Similar Specifications</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
