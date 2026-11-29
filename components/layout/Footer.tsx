"use client";

import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";
import Logo from "@/components/ui/Logo";
import { companyInfo } from "@/data/company";
import { createWhatsAppChatUrl } from "@/lib/whatsapp";
import CookieSettingsButton from "@/components/seo/CookieSettingsButton";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";

const quickLinks = [
  { title: "Home", href: "/" },
  { title: "About Glosprint", href: "/about" },
  { title: "Printing Press Dubai", href: "/dubai-printing-press" },
  { title: "Our Portfolio", href: "/portfolio" },
  { title: "Printing Capabilities", href: "/printing-capabilities" },
  { title: "Knowledge & Blog", href: "/blog" },
  { title: "Request a Quote", href: "/request-a-quote" },
  { title: "Contact Our Atelier", href: "/contact" },
];

const printingServicesLinks = [
  { title: "Custom Stickers & Labels", href: "/services/sticker-label-printing" },
  { title: "Luxury Business Cards", href: "/services/business-card-printing" },
  { title: "Die-Cut Vinyl Stickers", href: "/products/die-cut-stickers" },
  { title: "Foil-Stamped Cards", href: "/products/luxury-foil-business-cards" },
  { title: "Flyers & Brochures", href: "/services/brochure-printing" },
  { title: "Custom Rigid Boxes & Packaging", href: "/services/packaging-printing" },
  { title: "Posters & Roll-Up Banners", href: "/services/large-format-printing" },
  { title: "Corporate Stationery Suites", href: "/services/corporate-stationery" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = createWhatsAppChatUrl();

  return (
    <footer className="bg-[#0D0D10] border-t border-[#27272A] text-[#A1A1AA]">
      {/* Top Pre-Footer Highlight Bar */}
      <div className="bg-[#141416] border-b border-[#27272A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center">
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#050505] border border-[#27272A] flex items-center justify-center shrink-0 shadow-2xs">
                <MapPin className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-bold text-[#A1A1AA]">Atelier &amp; Press</p>
                <p className="text-sm font-medium text-white">{companyInfo.address.street}, {companyInfo.address.city}, UAE</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#050505] border border-[#27272A] flex items-center justify-center shrink-0 shadow-2xs">
                <Phone className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-bold text-[#A1A1AA]">Direct Consultation</p>
                <a
                  href={`tel:${companyInfo.phone}`}
                  onClick={() => trackPhoneClick("footer_highlight", companyInfo.phone)}
                  data-analytics-location="footer_highlight"
                  className="text-sm font-medium text-white hover:text-[#D4AF37] transition-colors"
                >
                  {companyInfo.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#050505] border border-[#27272A] flex items-center justify-center shrink-0 shadow-2xs">
                <MessageSquare className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-bold text-[#A1A1AA]">Instant VIP Inquiry</p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("footer_highlight", "Chat on WhatsApp")}
                  data-analytics-location="footer_highlight"
                  className="text-sm font-semibold text-[#D4AF37] hover:text-[#AA7C11] transition-colors flex items-center gap-1.5"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Footer Multi-Column Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 xl:gap-12">
          
          {/* Column 1: Glosprint Logo, Short Description & Social Links */}
          <div className="space-y-6">
            <div className="logo-container">
              <Logo size="lg" />
            </div>
            
            <p className="text-sm text-[#A1A1AA] leading-relaxed font-light">
              Glosprint is Dubai&apos;s premier commercial and luxury printing press. Specializing in bespoke custom sticker printing, executive business cards, and luxury brand packaging engineered with German press precision.
            </p>

            {/* Social Media Links */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white mb-3">
                Connect With Us
              </p>
              <div className="flex items-center gap-2.5">
                {/* Instagram */}
                <a
                  href="https://instagram.com/glosprint.ae"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#141416] border border-[#27272A] hover:border-[#D4AF37] text-white hover:text-[#D4AF37] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                {/* LinkedIn */}
                <a
                  href="https://linkedin.com/company/glosprint"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#141416] border border-[#27272A] hover:border-[#D4AF37] text-white hover:text-[#D4AF37] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                {/* WhatsApp */}
                <a
                  href={createWhatsAppChatUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#141416] border border-[#27272A] hover:border-[#D4AF37] text-white hover:text-[#D4AF37] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
                  aria-label="WhatsApp"
                >
                  <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
                </a>
                {/* Facebook */}
                <a
                  href="https://facebook.com/glosprint.ae"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#141416] border border-[#27272A] hover:border-[#D4AF37] text-white hover:text-[#D4AF37] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
                  aria-label="Facebook"
                >
                  <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                  </svg>
                </a>
                {/* X (Twitter) */}
                <a
                  href="https://x.com/glosprint_ae"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#141416] border border-[#27272A] hover:border-[#D4AF37] text-white hover:text-[#D4AF37] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
                  aria-label="X (Twitter)"
                >
                  <svg className="w-3.5 h-3.5 fill-currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-5 border-b border-[#D4AF37]/40 pb-2 inline-block">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DED8CE] group-hover:bg-[#D4AF37] transition-colors" />
                    <span>{link.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Printing Services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-5 border-b border-[#D4AF37]/40 pb-2 inline-block">
              Printing Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {printingServicesLinks.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DED8CE] group-hover:bg-[#D4AF37] transition-colors" />
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-5 border-b border-[#D4AF37]/40 pb-2 inline-block">
              Contact Information
            </h3>

            <div className="space-y-3 text-xs text-[#A1A1AA]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{companyInfo.address.street}, {companyInfo.address.neighborhood}, {companyInfo.address.city}, United Arab Emirates</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href={`tel:${companyInfo.phone}`}
                  onClick={() => trackPhoneClick("footer_contact_list", companyInfo.phone)}
                  data-analytics-location="footer_contact_list"
                  className="text-white hover:text-[#D4AF37] font-medium transition-colors"
                >
                  {companyInfo.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href={`mailto:${companyInfo.email}`} className="text-[#D4AF37] hover:underline transition-colors">
                  {companyInfo.email}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Mon – Sat: 8:30 AM – 7:30 PM (GST)</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#27272A]">
              <Link
                href="/request-a-quote"
                data-cta-name="Request a Quote"
                data-analytics-location="footer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#18181B] hover:bg-[#D4AF37] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Legal Copyright Bar */}
      <div className="border-t border-[#27272A] pt-6 pb-12 sm:pb-8 text-xs text-[#A1A1AA] bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {currentYear} {companyInfo.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 text-center sm:text-right text-[#A1A1AA]">
            <span>Licensed commercial printing &amp; packaging manufacturer in Dubai, United Arab Emirates.</span>
            <span className="text-[#27272A] hidden sm:inline">|</span>
            <CookieSettingsButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
