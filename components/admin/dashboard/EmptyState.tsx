import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  action?: { label: string; href: string };
  className?: string;
}

export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xs border border-dashed border-[#27272A] bg-[#08080A] px-6 py-12 text-center",
        className
      )}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xs border border-[#27272A] bg-[#141416] text-[#71717A]">
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <p className="mt-3 text-sm font-light text-white">{title}</p>
      <p className="mt-1.5 max-w-md text-[11px] leading-relaxed text-[#71717A]">
        {description}
      </p>
      {action && (
        <Link
          href={action.href}
          className="mt-4 inline-flex items-center gap-1.5 rounded-xs border border-[#D4AF37]/40 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37] transition-colors hover:bg-[#D4AF37]/10 hover:text-[#F3E5AB]"
        >
          {action.label}
          <ArrowRight className="h-3 w-3" aria-hidden />
        </Link>
      )}
    </div>
  );
}
