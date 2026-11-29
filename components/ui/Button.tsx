import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary" | "gold" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  isExternal?: boolean;
}

export default function Button({
  href,
  variant = "primary",
  size = "md",
  children,
  icon,
  iconPosition = "right",
  isExternal = false,
  className = "",
  ...props
}: ButtonProps) {
  const sizeClasses = {
    sm: "px-3.5 py-2 text-xs font-semibold uppercase tracking-wider min-h-[38px]",
    md: "px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider min-h-[44px]",
    lg: "px-5 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm md:text-base font-semibold uppercase tracking-wider min-h-[48px]",
  };

  const variantClasses = {
    primary:
      "bg-[#D4AF37] text-black hover:bg-[#F3E5AB] border border-[#D4AF37] hover:border-[#F3E5AB] font-bold shadow-[0_10px_24px_-16px_rgba(212,175,55,0.7)] hover:shadow-[0_14px_30px_-14px_rgba(212,175,55,0.9)] transition-all duration-300",
    secondary:
      "bg-[#18181B] text-white hover:bg-[#27272A] hover:text-[#D4AF37] border border-[#27272A] hover:border-[#D4AF37] transition-all duration-300",
    gold:
      "bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#AA7C11] text-black hover:brightness-110 border border-[#D4AF37] font-bold shadow-[0_10px_24px_-16px_rgba(212,175,55,0.8)] transition-all duration-300",
    outline:
      "bg-transparent text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black border border-[#D4AF37] font-semibold transition-all duration-300",
    ghost:
      "bg-transparent text-[#A1A1AA] hover:text-white hover:bg-[#18181B] border border-transparent transition-all duration-300",
  };

  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-xs transition-all duration-300 cursor-pointer select-none text-center hover:-translate-y-0.5 max-w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]";
  const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  if (href) {
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
        >
          {icon && iconPosition === "left" && icon}
          <span>{children}</span>
          {icon && iconPosition === "right" && icon}
        </a>
      );
    }

    return (
      <Link href={href} className={combinedClasses}>
        {icon && iconPosition === "left" && icon}
        <span>{children}</span>
        {icon && iconPosition === "right" && icon}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {icon && iconPosition === "left" && icon}
      <span>{children}</span>
      {icon && iconPosition === "right" && icon}
    </button>
  );
}
