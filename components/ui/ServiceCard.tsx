import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Clock, Package } from "lucide-react";
import { Service } from "@/types";

interface ServiceCardProps {
  service: Service;
  priority?: boolean;
}

export default function ServiceCard({ service, priority = false }: ServiceCardProps) {
  return (
    <div className="group flex flex-col bg-[#141416] border border-[#27272A] rounded-xs overflow-hidden transition-all duration-300 hover:bg-[#0D0D10] hover:border-[#D4AF37] hover:shadow-xl">
      {/* Service Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0D0D10]">
        <Image
          src={service.heroImage}
          alt={service.heroImageAlt || `${service.name} printing services in Dubai — GLOSPRINT`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

        <div className="absolute top-4 left-4">
          <span className="inline-block px-2.5 py-1 bg-[#050505]/90 backdrop-blur-xs text-[11px] font-semibold uppercase tracking-wider text-white rounded-xs border border-[#27272A]">
            {service.category}
          </span>
        </div>
      </div>

      {/* Content Container */}
      <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <h3 className="text-xl font-medium text-white group-hover:text-[#D4AF37] transition-colors font-serif leading-snug">
            <Link href={`/services/${service.slug}`} className="focus:outline-hidden">
              {service.name}
            </Link>
          </h3>
          <p className="text-sm text-[#A1A1AA] line-clamp-2 leading-relaxed font-light">
            {service.shortDescription}
          </p>
        </div>

        {/* Specs and Embellishments */}
        <div className="pt-3 border-t border-[#27272A] space-y-2.5">
          <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{service.turnaround}</span>
            </span>
            <span className="flex items-center gap-1">
              <Package className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Min: {service.minOrder}</span>
            </span>
          </div>

          <div className="pt-1">
            <p className="text-[11px] uppercase tracking-wider font-semibold text-[#A1A1AA] mb-1.5 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              <span>Key Finishes</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {service.finishes.slice(0, 3).map((finish) => (
                <span
                  key={finish}
                  className="text-[11px] px-2 py-0.5 bg-[#0D0D10] text-[#A1A1AA] border border-[#27272A] rounded-xs"
                >
                  {finish}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Links */}
        <div className="pt-4 border-t border-[#27272A] flex items-center justify-between">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white group-hover:text-[#D4AF37] transition-colors"
          >
            <span>Explore {service.name}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href={`/request-a-quote?service=${encodeURIComponent(service.name)}`}
            className="text-xs text-[#D4AF37] hover:underline font-medium"
          >
            Request Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
