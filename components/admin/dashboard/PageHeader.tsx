import { CalendarDays } from "lucide-react";
import {
  getDateRangeLabel,
  type DateRangeValue,
} from "@/lib/admin/dashboard";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  range?: DateRangeValue;
  actions?: React.ReactNode;
}

export default function PageHeader({
  eyebrow = "Private dashboard",
  title,
  description,
  range,
  actions,
}: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 border-b border-[#1F1F23] pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0 space-y-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
          {eyebrow}
        </p>
        <h1 className="text-2xl font-light tracking-tight text-white sm:text-[28px]">
          {title}
        </h1>
        {description && (
          <p className="max-w-3xl text-[13px] font-light leading-relaxed text-[#A1A1AA]">
            {description}
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {range && (
          <span className="inline-flex items-center gap-1.5 rounded-xs border border-[#27272A] bg-[#0A0A0C] px-2.5 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
            <CalendarDays className="h-3 w-3 text-[#52525B]" aria-hidden />
            {getDateRangeLabel(range)}
          </span>
        )}
        {actions}
      </div>
    </header>
  );
}
