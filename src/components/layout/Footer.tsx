import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  ArrowUpRight,
  Instagram,
  Linkedin,
  Facebook,
  Twitter,
} from "lucide-react";
import Logo from "@/components/ui/Logo";
import { companyInfo } from "@/data/company";
import { createWhatsAppChatUrl } from "@/lib/whatsapp";

const quickLinks = [
  { title: "Home", href: "/" },
  { title: "About Glosprint", href: "/about" },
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

const socialMediaLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com/glosprint.ae",
    icon: Instagram,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/glosprint",
    icon: Linkedin,
  },
  {
    name: "WhatsApp Direct",
    href: createWhatsAppChatUrl(),
    icon: MessageSquare,
  },
  {
    name: "Facebook",
    href: "https://facebook.com/glosprint.ae",
    icon: Facebook,
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/glosprint_ae",
    icon: Twitter,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = createWhatsAppChatUrl();

  return (
    <footer className="bg-[#EEEAE2] border-t border-[#DED8CE] text-[#626B75]">
      {/* Top Pre-Footer Highlight Bar */}
      <div className="bg-[#FFFFFF] border-b border-[#DED8CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center">
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#FAF8F3] border border-[#DED8CE] flex items-center justify-center shrink-0 shadow-2xs">
                <MapPin className="w-5 h-5 text-[#B8734E]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-bold text-[#626B75]">Atelier &amp; Press</p>
                <p className="text-sm font-medium text-[#14243A]">{companyInfo.address.street}, {companyInfo.address.city}, UAE</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#FAF8F3] border border-[#DED8CE] flex items-center justify-center shrink-0 shadow-2xs">
                <Phone className="w-5 h-5 text-[#B8734E]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-bold text-[#626B75]">Direct Consultation</p>
                <a href={`tel:${companyInfo.phone}`} className="text-sm font-medium text-[#14243A] hover:text-[#B8734E] transition-colors">
                  {companyInfo.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#FAF8F3] border border-[#DED8CE] flex items-center justify-center shrink-0 shadow-2xs">
                <MessageSquare className="w-5 h-5 text-[#B8734E]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-bold text-[#626B75]">Instant VIP Inquiry</p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#B8734E] hover:text-[#9A5C3C] transition-colors flex items-center gap-1.5"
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
            
            <p className="text-sm text-[#626B75] leading-relaxed font-light">
              Glosprint is Dubai&apos;s premier commercial and luxury printing press. Specializing in bespoke custom sticker printing, executive business cards, and luxury brand packaging engineered with German press precision.
            </p>

            {/* Social Media Links */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#14243A] mb-3">
                Connect With Us
              </p>
              <div className="flex items-center gap-2.5">
                {socialMediaLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-[#FFFFFF] border border-[#DED8CE] hover:border-[#B8734E] text-[#14243A] hover:text-[#B8734E] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
                    aria-label={social.name}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#14243A] mb-5 border-b border-[#B8734E]/40 pb-2 inline-block">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#626B75] hover:text-[#B8734E] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DED8CE] group-hover:bg-[#B8734E] transition-colors" />
                    <span>{link.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Printing Services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#14243A] mb-5 border-b border-[#B8734E]/40 pb-2 inline-block">
              Printing Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {printingServicesLinks.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-[#626B75] hover:text-[#B8734E] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DED8CE] group-hover:bg-[#B8734E] transition-colors" />
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#14243A] mb-5 border-b border-[#B8734E]/40 pb-2 inline-block">
              Contact Information
            </h3>

            <div className="space-y-3 text-xs text-[#626B75]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B8734E] shrink-0 mt-0.5" />
                <span>{companyInfo.address.street}, {companyInfo.address.neighborhood}, {companyInfo.address.city}, United Arab Emirates</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B8734E] shrink-0" />
                <a href={`tel:${companyInfo.phone}`} className="text-[#14243A] hover:text-[#B8734E] font-medium transition-colors">
                  {companyInfo.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B8734E] shrink-0" />
                <a href={`mailto:${companyInfo.email}`} className="text-[#B8734E] hover:underline transition-colors">
                  {companyInfo.email}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#B8734E] shrink-0" />
                <span>Mon – Sat: 8:30 AM – 7:30 PM (GST)</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DED8CE]">
              <Link
                href="/request-a-quote"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#14243A] hover:bg-[#B8734E] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Legal Copyright Bar */}
      <div className="border-t border-[#DED8CE] py-6 text-xs text-[#626B75] bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {currentYear} {companyInfo.legalName}. All rights reserved.</p>
          <p className="text-center sm:text-right text-[#626B75]">
            Licensed commercial printing &amp; packaging manufacturer in Dubai, United Arab Emirates.
          </p>
        </div>
      </div>
    </footer>
  );
}
