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
    sm: "px-4 py-2 text-xs font-semibold uppercase tracking-wider",
    md: "px-6 py-3 text-sm font-semibold uppercase tracking-wider",
    lg: "px-8 py-4 text-sm md:text-base font-semibold uppercase tracking-wider",
  };

  const variantClasses = {
    primary:
      "bg-[#14243A] text-white hover:bg-[#B8734E] border border-[#14243A] hover:border-[#B8734E] font-bold shadow-[0_10px_24px_-16px_rgba(20,36,58,0.7)] hover:shadow-[0_14px_30px_-14px_rgba(184,115,78,0.65)] transition-all duration-300",
    secondary:
      "bg-transparent text-[#14243A] hover:bg-[#14243A] hover:text-white border border-[#14243A] shadow-none transition-all duration-300",
    gold:
      "bg-[#B8734E] text-white hover:bg-[#9A5C3C] border border-[#B8734E] hover:border-[#9A5C3C] font-bold shadow-[0_10px_24px_-16px_rgba(184,115,78,0.8)] hover:shadow-[0_14px_30px_-14px_rgba(154,92,60,0.7)] transition-all duration-300",
    outline:
      "bg-transparent text-[#B8734E] hover:bg-[#B8734E] hover:text-white border border-[#B8734E] transition-all duration-300",
    ghost:
      "bg-transparent text-[#626B75] hover:text-[#14243A] hover:bg-[#EEEAE2] border border-transparent transition-all duration-300",
  };

  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-xs transition-all duration-300 cursor-pointer select-none text-center hover:-translate-y-0.5";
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
