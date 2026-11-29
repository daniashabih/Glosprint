"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageSquare, Clock, MapPin, ChevronDown } from "lucide-react";
import { headerNav } from "@/data/navigation";
import { companyInfo } from "@/data/company";
import { createWhatsAppChatUrl } from "@/lib/whatsapp";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import MobileNav from "@/components/layout/MobileNav";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";

export default function Header() {
  const pathname = usePathname();
  const whatsappUrl = createWhatsAppChatUrl();

  const isNavActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#050505]/95 backdrop-blur-md border-b border-[#27272A]">
      {/* Top Announcement & Quick Contact Bar */}
      <div className="hidden md:block bg-[#0D0D10] border-b border-[#27272A] py-2 text-xs text-[#A1A1AA]">
        <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 lg:gap-6">
            <Link
              href="/dubai-printing-press"
              className="flex items-center gap-1.5 text-[#A1A1AA] hover:text-[#D4AF37] transition-colors shrink-0"
              title="Glosprint Commercial Printing Press in Al Quoz, Dubai"
            >
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span>{companyInfo.address.neighborhood}, {companyInfo.address.city}, UAE</span>
            </Link>
            <div className="hidden xl:flex items-center gap-1.5 shrink-0">
              <Clock className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span>Mon – Sat: 8:30 AM – 7:30 PM GST</span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <a
              href={`tel:${companyInfo.phone}`}
              onClick={() => trackPhoneClick("header_topbar", companyInfo.phone)}
              data-analytics-location="header_topbar"
              className="flex items-center gap-1.5 text-[#A1A1AA] hover:text-[#D4AF37] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span>{companyInfo.phoneDisplay}</span>
            </a>
            <span className="text-[#27272A]">|</span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("header_topbar", "WhatsApp Direct")}
              data-analytics-location="header_topbar"
              className="flex items-center gap-1.5 text-[#D4AF37] hover:text-white font-medium transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="w-full max-w-7xl 2xl:max-w-[1536px] mx-auto px-3 sm:px-6 lg:px-8 xl:px-12 overflow-visible">
        <div className="flex items-center justify-between gap-2.5 sm:gap-4 min-h-[70px] sm:min-h-[76px] md:min-h-[84px] py-2 overflow-visible">
          {/* Logo Container */}
          <div className="logo-container shrink-0">
            <Logo priority />
          </div>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-2 xl:gap-4 2xl:gap-6 whitespace-nowrap"
            aria-label="Main Navigation"
          >
            {headerNav.map((item) => {
              const active = isNavActive(item.href);

              return item.children ? (
                <div key={item.href} className="relative group py-4">
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 text-[11px] xl:text-xs font-semibold uppercase tracking-wider transition-colors ${
                      active
                        ? "text-[#D4AF37]"
                        : "text-white hover:text-[#D4AF37]"
                    }`}
                  >
                    <span>{item.title}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 ${
                        active ? "text-[#D4AF37]" : "text-[#A1A1AA] group-hover:text-[#D4AF37]"
                      }`}
                    />
                  </Link>
                  {/* Dropdown Menu */}
                  <div className="absolute top-full left-0 w-80 bg-[#141416] border border-[#27272A] shadow-2xl rounded-xs p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 whitespace-normal">
                    <div className="space-y-1">
                      {item.children.map((subItem) => (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          className="block p-2.5 rounded-xs hover:bg-[#0D0D10] transition-colors group/item"
                        >
                          <div className="text-xs font-semibold text-white group-hover/item:text-[#D4AF37] transition-colors">
                            {subItem.title}
                          </div>
                          {subItem.description && (
                            <div className="text-[11px] text-[#A1A1AA] font-light mt-0.5 line-clamp-1">
                              {subItem.description}
                            </div>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[11px] xl:text-xs font-semibold uppercase tracking-wider transition-colors relative py-1 group ${
                    active
                      ? "text-[#D4AF37]"
                      : "text-white hover:text-[#D4AF37]"
                  }`}
                >
                  {item.title}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#D4AF37] transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Action CTA & Mobile Nav */}
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            <Button
              href="/request-a-quote"
              variant="primary"
              size="sm"
              data-cta-name="Request a Quote"
              data-analytics-location="header_navbar"
              className="hidden sm:inline-flex tracking-wider text-[11px] xl:text-xs uppercase whitespace-nowrap shadow-sm hover:shadow-md px-3 py-2 xl:px-4 xl:py-2.5"
            >
              Request a Quote
            </Button>

            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
