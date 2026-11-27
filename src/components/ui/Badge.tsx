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
    gold: "bg-[#B8734E]/15 text-[#B8734E] border border-[#B8734E]/50",
    dark: "bg-[#EEEAE2] text-[#14243A] border border-[#DED8CE]",
    outline: "bg-transparent text-[#626B75] border border-[#DED8CE]",
    subtle: "bg-[#FFFFFF] text-[#626B75] border border-[#DED8CE]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-xs ${variantMap[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
