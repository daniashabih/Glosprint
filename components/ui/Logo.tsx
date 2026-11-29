import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  priority?: boolean;
}

export default function Logo({
  className = "",
  size = "md",
  priority = false,
}: LogoProps) {
  // Size classes to preserve complete aspect ratio without any cropping across all devices
  const sizeClasses = {
    sm: "h-8 max-w-[130px] sm:h-9 sm:max-w-[140px]",
    md: "h-10 max-w-[155px] sm:h-12 sm:max-w-[190px]",
    lg: "h-12 max-w-[180px] sm:h-16 sm:max-w-[240px]",
    xl: "h-14 max-w-[210px] sm:h-20 sm:max-w-[300px]",
  }[size];

  return (
    <Link
      href="/"
      className={`logo-container inline-flex items-center transition-opacity hover:opacity-90 overflow-visible ${className}`.trim()}
      aria-label="GLOSPRINT — Premium Printing & Creative Branding Dubai"
    >
      <Image
        src="/logo/glosprint-logo.png"
        alt="GLOSPRINT — Premium Printing & Creative Branding Dubai"
        width={900}
        height={535}
        priority={priority}
        className={`w-auto ${sizeClasses} object-contain object-left shrink-0`}
        unoptimized
      />
    </Link>
  );
}
