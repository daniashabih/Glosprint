"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageSquare, ArrowRight, ChevronRight, ChevronDown } from "lucide-react";
import { headerNav } from "@/data/navigation";
import { companyInfo } from "@/data/company";
import { createWhatsAppChatUrl } from "@/lib/whatsapp";
import Logo from "@/components/ui/Logo";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const pathname = usePathname();

  // Prevent background scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const whatsappUrl = createWhatsAppChatUrl();

  const toggleSection = (title: string) => {
    setExpandedSection(expandedSection === title ? null : title);
  };

  return (
    <div className="lg:hidden flex items-center">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-[#14243A] hover:text-[#B8734E] transition-colors focus:outline-hidden cursor-pointer"
        aria-label={isOpen ? "Close Menu" : "Open Menu"}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#14243A]/65 backdrop-blur-xs transition-opacity"
          onClick={() => {
            setIsOpen(false);
            setExpandedSection(null);
          }}
        />
      )}

      {/* Slide-out Drawer */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-[88%] max-w-sm bg-[#FAF8F3] border-l border-[#DED8CE] shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Top Header of Drawer */}
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 min-h-[76px] bg-[#EEEAE2] border-b border-[#DED8CE] overflow-visible">
          <div className="logo-container">
            <Logo />
          </div>
          <button
            onClick={() => {
              setIsOpen(false);
              setExpandedSection(null);
            }}
            className="p-2 text-[#626B75] hover:text-[#B8734E] transition-colors cursor-pointer shrink-0"
            aria-label="Close Menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <nav className="flex flex-col space-y-3" aria-label="Mobile Navigation">
            {headerNav.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              if (item.children) {
                const isExpanded = expandedSection === item.title;
                return (
                  <div key={item.href} className="border-b border-[#DED8CE] pb-3">
                    <button
                      onClick={() => toggleSection(item.title)}
                      className={`w-full text-base font-semibold py-1 flex items-center justify-between transition-colors cursor-pointer ${
                        isActive
                          ? "text-[#B8734E]"
                          : "text-[#14243A] hover:text-[#B8734E]"
                      }`}
                    >
                      <span>{item.title}</span>
                      <ChevronRight
                        className={`w-4 h-4 text-[#B8734E] transition-transform duration-200 ${
                          isExpanded ? "rotate-90" : ""
                        }`}
                      />
                    </button>
                    {isExpanded && (
                      <div className="mt-2 pl-3 space-y-2 border-l-2 border-[#B8734E]/40">
                        {item.children.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            onClick={() => {
                              setIsOpen(false);
                              setExpandedSection(null);
                            }}
                            className="block py-1 text-xs text-[#626B75] hover:text-[#B8734E] transition-colors"
                          >
                            <span className="font-medium text-[#14243A] block">{subItem.title}</span>
                            {subItem.description && (
                              <span className="text-[11px] text-[#626B75] block line-clamp-1">{subItem.description}</span>
                            )}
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
                  className={`text-base font-medium transition-colors py-1 flex items-center justify-between ${
                    isActive
                      ? "text-[#B8734E] font-semibold"
                      : "text-[#14243A] hover:text-[#B8734E]"
                  }`}
                >
                  <span>{item.title}</span>
                  <ArrowRight className={`w-4 h-4 ${isActive ? "text-[#B8734E]" : "text-[#626B75]"}`} />
                </Link>
              );
            })}
          </nav>

          {/* Direct CTA */}
          <div className="pt-2">
            <Link
              href="/request-a-quote?service=Custom%20Sticker%20Printing"
              onClick={() => setIsOpen(false)}
              className="w-full inline-flex items-center justify-center px-5 py-3.5 text-xs font-bold uppercase tracking-wider bg-[#14243A] text-white hover:bg-[#B8734E] transition-colors rounded-full shadow-md"
            >
              Request a Custom Quote
            </Link>
          </div>

          {/* Drawer Footer Contact */}
          <div className="pt-6 border-t border-[#DED8CE] space-y-3">
            <a
              href={`tel:${companyInfo.phone}`}
              className="flex items-center gap-3 text-xs text-[#626B75] hover:text-[#B8734E] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#B8734E]" />
              <span>{companyInfo.phoneDisplay}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-xs text-[#B8734E] font-medium hover:text-[#14243A] transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}