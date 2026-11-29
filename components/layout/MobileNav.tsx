"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageSquare, ArrowRight, ChevronRight } from "lucide-react";
import { headerNav } from "@/data/navigation";
import { companyInfo } from "@/data/company";
import { createWhatsAppChatUrl } from "@/lib/whatsapp";
import Logo from "@/components/ui/Logo";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({});
  const pathname = usePathname();

  const toggleSubmenu = (href: string) => {
    setOpenSubmenus((prev) => ({
      ...prev,
      [href]: !prev[href],
    }));
  };

  // Prevent background scrolling when menu is open & listen for Escape key / window resize
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  const whatsappUrl = createWhatsAppChatUrl();

  return (
    <div className="lg:hidden flex items-center">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-white hover:text-[#D4AF37] transition-colors focus:outline-hidden cursor-pointer rounded-xs"
        aria-label={isOpen ? "Close Menu" : "Open Menu"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity"
          onClick={() => {
            setIsOpen(false);
          }}
          aria-hidden="true"
        />
      )}

      {/* Slide-out Drawer */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-[88%] max-w-[340px] xs:max-w-sm bg-[#050505] border-l border-[#27272A] shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Menu"
      >
        {/* Top Header of Drawer */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 min-h-[68px] sm:min-h-[76px] bg-[#0D0D10] border-b border-[#27272A] overflow-visible">
          <div className="logo-container">
            <Logo size="sm" />
          </div>
          <button
            onClick={() => {
              setIsOpen(false);
            }}
            className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#A1A1AA] hover:text-[#D4AF37] transition-colors cursor-pointer shrink-0 rounded-xs"
            aria-label="Close Menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          <nav className="flex flex-col space-y-2" aria-label="Mobile Navigation">
            {headerNav.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              if (item.children) {
                const isSubmenuOpen = !!openSubmenus[item.href];
                return (
                  <div key={item.href} className="border-b border-[#27272A] pb-2">
                    <button
                      onClick={() => toggleSubmenu(item.href)}
                      aria-expanded={isSubmenuOpen}
                      className={`w-full min-h-[44px] text-base font-semibold py-2 px-1 flex items-center justify-between transition-colors cursor-pointer ${
                        isActive
                          ? "text-[#D4AF37]"
                          : "text-white hover:text-[#D4AF37]"
                      }`}
                    >
                      <span>{item.title}</span>
                      <ChevronRight
                        className={`w-4 h-4 text-[#D4AF37] transition-transform duration-200 ${
                          isSubmenuOpen ? "rotate-90" : ""
                        }`}
                      />
                    </button>
                    {isSubmenuOpen && (
                      <div className="mt-1 pl-3 space-y-1 border-l-2 border-[#D4AF37]/40">
                        {item.children.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            onClick={() => setIsOpen(false)}
                            className="block min-h-[38px] text-xs text-[#A1A1AA] hover:text-[#D4AF37] py-2 transition-colors"
                          >
                            <span className="font-medium text-white block">{subItem.title}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-base font-medium transition-colors min-h-[44px] py-2 px-1 flex items-center justify-between border-b border-[#27272A]/50 last:border-b-0 ${
                    isActive
                      ? "text-[#D4AF37] font-semibold"
                      : "text-white hover:text-[#D4AF37]"
                  }`}
                >
                  <span>{item.title}</span>
                  <ArrowRight className={`w-4 h-4 ${isActive ? "text-[#D4AF37]" : "text-[#A1A1AA]"}`} />
                </Link>
              );
            })}
          </nav>

          {/* Direct CTA */}
          <div className="pt-2">
            <Link
              href="/request-a-quote"
              onClick={() => setIsOpen(false)}
              data-cta-name="Request a Custom Quote"
              data-analytics-location="mobile_nav_drawer"
              className="w-full inline-flex items-center justify-center min-h-[48px] px-5 py-3.5 text-xs font-bold uppercase tracking-wider bg-[#18181B] text-white hover:bg-[#D4AF37] transition-colors rounded-xs shadow-md"
            >
              Request a Custom Quote
            </Link>
          </div>

          {/* Drawer Footer Contact */}
          <div className="pt-5 border-t border-[#27272A] space-y-3">
            <a
              href={`tel:${companyInfo.phone}`}
              onClick={() => trackPhoneClick("mobile_nav_drawer", companyInfo.phone)}
              data-analytics-location="mobile_nav_drawer"
              className="flex items-center gap-3 text-xs text-[#A1A1AA] hover:text-[#D4AF37] min-h-[40px] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>{companyInfo.phoneDisplay}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("mobile_nav_drawer", "Chat on WhatsApp")}
              data-analytics-location="mobile_nav_drawer"
              className="flex items-center gap-3 text-xs text-[#D4AF37] font-medium hover:text-white min-h-[40px] transition-colors"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
