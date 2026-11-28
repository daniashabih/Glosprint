import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "gold" | "dark" | "outline" | "subtle";
  className?: string;
}

export default function Badge({
  children,
  variant = "gold",
  className = "",
}: BadgeProps) {
  const variantMap = {
    gold: "bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30",
    dark: "bg-[#18181B] text-white border border-[#14243A]",
    outline: "bg-transparent text-[#A1A1AA] border border-[#27272A]",
    subtle: "bg-[#0D0D10] text-[#A1A1AA] border border-[#27272A]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-xs ${variantMap[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
