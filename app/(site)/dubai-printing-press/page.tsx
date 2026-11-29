import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  MessageSquare,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Sparkles,
  Building2,
  Truck,
  Award,
  Layers,
  HelpCircle,
  FileText,
  Package,
} from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { companyInfo } from "@/data/company";
import { createWhatsAppChatUrl } from "@/lib/whatsapp";
import { buildMetadata } from "@/lib/seo";
import { createFAQSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Printing Press Dubai | Premium Commercial & Luxury Printing Services",
  description:
    "GLOSPRINT is Dubai's premier commercial printing press in Al Quoz 3. Luxury business cards, custom die-cut stickers, rigid box packaging, brochures, and same-day event printing across Dubai & the UAE.",
  canonicalPath: "/dubai-printing-press",
  keywords: [
    "Printing Press Dubai",
    "Printing Services Dubai",
    "Commercial Printing Press Dubai",
    "Luxury Printing Press UAE",
    "Printing Press Al Quoz",
    "Printing Company in Dubai",
    "Best Printing Press in Dubai",
    "Same Day Printing Dubai",
    "Offset Printing Dubai",
    "Digital Printing Press Dubai",
  ],
});

const dubaiPrintFaqs = [
  {
    question: "Where is GLOSPRINT's printing facility located in Dubai?",
    answer:
      "Our main production press and client consultation showroom are located at Unit 14, Street 18B, Al Quoz Industrial Area 3, Dubai, United Arab Emirates. Clients can visit us to review paper swatches, inspect live press proofs, and collect finished orders.",
  },
  {
    question: "Do you deliver across all Dubai districts and other UAE Emirates?",
    answer:
      "Yes. We operate dedicated daily courier dispatches across all Dubai districts including DIFC, Downtown Dubai, Business Bay, Dubai World Trade Centre (DWTC), Dubai Media City, Dubai Internet City, Dubai Design District (d3), Dubai Marina, and JAFZA. We also provide express nationwide courier delivery to Abu Dhabi, Sharjah, Ajman, and all other Emirates.",
  },
  {
    question: "How fast is your printing turnaround for urgent Dubai exhibitions and corporate events?",
    answer:
      "For urgent summits at DWTC or corporate meetings, we provide a 24-hour express digital turnaround on marketing brochures, business cards, flyer handouts, roll-up banners, and waterproof stickers. Standard offset and multi-finish packaging orders take 3 to 5 business days following artwork approval.",
  },
  {
    question: "Can I inspect physical paper stocks and foil swatches before ordering?",
    answer:
      "Yes. You are welcome to visit our Al Quoz showroom to browse our library of over 200 European paperboards, Italian linen, 600gsm pure cotton, hot foil swatches (Champagne Gold, Rose Gold, Copper, Silver), and unprinted structural CAD packaging prototypes.",
  },
  {
    question: "Are your printing inks and sticker materials suitable for the UAE climate?",
    answer:
      "Absolutely. Our outdoor vinyl stickers, vehicle graphics, and exterior packaging feature UV-resistant German pigment inks and high-grade laminations engineered to withstand Dubai's extreme sun, heat, and humidity without peeling, fading, or bubbling.",
  },
  {
    question: "Do you provide UAE VAT-compliant invoicing for corporate procurement?",
    answer:
      "Yes. Glosprint is a licensed UAE commercial entity (Glosprint Creative & Commercial Printing LLC). All quotations, proformas, and tax invoices are 100% compliant with UAE Federal Tax Authority (FTA) 5% VAT regulations.",
  },
];

const serviceHighlights = [
  {
    title: "Luxury Business Cards",
    description:
      "Ultra-thick 600gsm cotton, German hot foil stamping, dimensional spot UV, letterpress debossing, and metallic edge gilding for Dubai executives.",
    link: "/services/business-card-printing",
    image: "/images/services/business-cards.jpg",
  },
  {
    title: "Custom Stickers & Labels",
    description:
      "Laser die-cut vinyl stickers, waterproof roll labels on 25mm/76mm cores, holographic badges, and food-grade packaging labels.",
    link: "/services/sticker-label-printing",
    image: "/images/services/custom-stickers.jpg",
  },
  {
    title: "Bespoke Rigid Boxes & Packaging",
    description:
      "Magnetic closure presentation boxes, luxury perfume cartons, retail sleeves, and custom product packaging manufactured in Dubai.",
    link: "/services/packaging-printing",
    image: "/images/services/product-packaging.jpg",
  },
  {
    title: "Corporate Brochures & Lookbooks",
    description:
      "Saddle-stitched, wire-o, and hardbound corporate lookbooks, property developer brochures, and annual financial reports.",
    link: "/services/brochure-printing",
    image: "/images/services/flyers-brochures.jpg",
  },
  {
    title: "Exhibition Displays & Banners",
    description:
      "Turnkey trade show tension backdrops, heavy-duty aluminium roll-ups, foam board signs, and summit collateral for DWTC & ADNEC.",
    link: "/services/large-format-printing",
    image: "/images/services/posters-banners.jpg",
  },
  {
    title: "Executive Corporate Stationery",
    description:
      "Watermarked luxury letterheads, foil-lined presentation folders, branded envelopes, and corporate gift collateral.",
    link: "/services/corporate-stationery",
    image: "/images/services/corporate-stationery.jpg",
  },
];

const dubaiDistricts = [
  {
    name: "DIFC, Downtown & Business Bay",
    focus: "Corporate Identity & Executive Printing",
    description:
      "Serving financial institutions, investment funds, multinational HQs, and luxury law practices with heavyweight foiled business cards, leatherette portfolios, and financial reports.",
  },
  {
    name: "Dubai World Trade Centre (DWTC) & Summits",
    focus: "Exhibition Collateral & Emergency Turnaround",
    description:
      "Rapid 24-hour printing for international exhibitors at DWTC, GITEX, Arab Health, and Beautyworld: roll-up displays, tension fabric walls, brochures, and badge collateral.",
  },
  {
    name: "Dubai Design District (d3) & Media City",
    focus: "Creative Lookbooks & Artisanal Packaging",
    description:
      "Partnering with design houses, advertising agencies, and fashion founders for tactile letterpress stationery, swatch folders, and boutique shopping bags.",
  },
  {
    name: "Dubai Mall, Jumeirah & Retail Hubs",
    focus: "Luxury Retail Packaging & Cartons",
    description:
      "Manufacturing bespoke magnetic rigid gift boxes, perfume packaging, foiled hang tags, and branded ribbons for UAE luxury retailers and e-commerce brands.",
  },
  {
    name: "Al Quoz, Dubai South & JAFZA Logistics",
    focus: "Industrial Labels & Barcode Stickers",
    description:
      "High-volume dispenser roll labels, thermal barcode stickers, tamper-evident security labels, and reinforced corrugated shipper boxes.",
  },
  {
    name: "Abu Dhabi & UAE Nationwide Delivery",
    focus: "Government & Inter-Emirate Dispatch",
    description:
      "Next-day secure courier delivery to government departments, embassies, and commercial headquarters across Abu Dhabi, Sharjah, and all Northern Emirates.",
  },
];

export default function DubaiPrintingPressPage() {
  const whatsappUrl = createWhatsAppChatUrl();
  const faqSchema = createFAQSchema(dubaiPrintFaqs);

  return (
    <>
      {faqSchema && <JsonLd data={faqSchema} />}

      {/* Hero Section */}
      <section className="bg-[#000000] border-b border-[#27272A] relative overflow-hidden pt-12 pb-16 md:py-24">
        <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs
            items={[{ name: "Printing Press Dubai", url: "/dubai-printing-press" }]}
          />

          <div className="mt-8 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141416] border border-[#27272A] text-xs font-semibold text-[#D4AF37] mb-4">
              <MapPin className="w-3.5 h-3.5" />
              <span>Al Quoz Industrial 3, Dubai &bull; Serving UAE Nationwide</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-light text-white leading-tight">
              Dubai&apos;s Premier Commercial <span className="gold-gradient-text font-normal">Printing Press</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#A1A1AA] leading-relaxed font-light">
              GLOSPRINT is a full-service commercial and luxury printing press located in Al Quoz, Dubai. From precision German Heidelberg offset lithography to rapid 24-hour digital event printing, we deliver tactile perfection for leading brands, corporate enterprises, and creative visionaries across the UAE.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/request-a-quote"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#F3E5AB] transition-all shadow-md"
              >
                <span>Request a Custom Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#141416] border border-[#27272A] text-white text-xs font-semibold uppercase tracking-wider rounded-xs hover:border-[#D4AF37] transition-all"
              >
                <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
                <span>Instant WhatsApp Inquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Business Snapshot */}
      <section className="bg-[#0D0D10] border-b border-[#27272A] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs text-[#A1A1AA]">
            
            <div className="flex items-center gap-3 p-4 bg-[#141416] border border-[#27272A] rounded-xs">
              <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0" />
              <div>
                <p className="font-bold text-white uppercase tracking-wider">Facility Address</p>
                <p className="truncate">{companyInfo.address.street}</p>
                <p>{companyInfo.address.city}, UAE</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-[#141416] border border-[#27272A] rounded-xs">
              <Clock className="w-5 h-5 text-[#D4AF37] shrink-0" />
              <div>
                <p className="font-bold text-white uppercase tracking-wider">Business Hours</p>
                <p>{companyInfo.openingHours[0].days}</p>
                <p>{companyInfo.openingHours[0].hours}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-[#141416] border border-[#27272A] rounded-xs">
              <Phone className="w-5 h-5 text-[#D4AF37] shrink-0" />
              <div>
                <p className="font-bold text-white uppercase tracking-wider">Direct Landline</p>
                <a href={`tel:${companyInfo.phone}`} className="text-white hover:text-[#D4AF37] transition-colors font-medium">
                  {companyInfo.phoneDisplay}
                </a>
                <p>Mon – Sat Support</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-[#141416] border border-[#27272A] rounded-xs">
              <Truck className="w-5 h-5 text-[#D4AF37] shrink-0" />
              <div>
                <p className="font-bold text-white uppercase tracking-wider">Delivery Coverage</p>
                <p className="text-white">All Dubai Districts &bull; 24h Express</p>
                <p>Nationwide UAE Dispatch</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Core Printing Services Grid */}
      <section className="py-20 md:py-28 bg-[#050505] border-b border-[#27272A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-14">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#D4AF37]">
              Commercial Capabilities
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-light text-white">
              Printing Solutions Tailored for Dubai Businesses
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] font-light">
              From corporate headquarters in DIFC to retail flagships in Dubai Mall, our press delivers unmatched tactile finishes engineered to UAE standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceHighlights.map((svc) => (
              <div
                key={svc.title}
                className="group bg-[#0D0D10] border border-[#27272A] rounded-xs overflow-hidden hover:border-[#D4AF37] transition-all flex flex-col"
              >
                <div className="relative h-48 w-full overflow-hidden bg-[#141416]">
                  <Image
                    src={svc.image}
                    alt={`${svc.title} - GLOSPRINT Printing Press Dubai, UAE`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D10] via-transparent to-transparent opacity-80" />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-lg font-serif text-white group-hover:text-[#D4AF37] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#A1A1AA] leading-relaxed font-light">
                      {svc.description}
                    </p>
                  </div>

                  <Link
                    href={svc.link}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] hover:text-[#AA7C11] transition-colors pt-2 border-t border-[#27272A]"
                  >
                    <span>Explore Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Dubai Service Areas & Logistics */}
      <section className="py-20 md:py-28 bg-[#0D0D10] border-b border-[#27272A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-14">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#D4AF37]">
              Regional Distribution
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-light text-white">
              Serving Every Commercial Hub Across Dubai &amp; the UAE
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] font-light">
              We operate centralized manufacturing from our Al Quoz facility with rapid daily dispatch logistics across all major business freezones and emirates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dubaiDistricts.map((district) => (
              <div
                key={district.name}
                className="p-6 bg-[#141416] border border-[#27272A] rounded-xs space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <Building2 className="w-4 h-4 text-[#D4AF37]" />
                  <h3 className="text-sm font-bold text-white">{district.name}</h3>
                </div>
                <p className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider">
                  {district.focus}
                </p>
                <p className="text-xs text-[#A1A1AA] leading-relaxed font-light">
                  {district.description}
                </p>
              </div>
            ))}
          </div>

          {/* Delivery & Climate Specifications Callout */}
          <div className="mt-12 p-8 bg-[#050505] border border-[#27272A] rounded-xs grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white font-serif text-base font-medium">
                <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
                <span>UAE Climate Engineered</span>
              </div>
              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                Formulated with UV-inhibiting inks and heat-resistant adhesives tested for 50&deg;C Dubai summers so labels and stickers never peel or fade.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white font-serif text-base font-medium">
                <Award className="w-5 h-5 text-[#D4AF37]" />
                <span>UAE VAT &amp; Procurement Ready</span>
              </div>
              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                Registered LLC with official 5% UAE VAT invoices, structured purchase order (PO) support, and vendor registration for government and corporate clients.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white font-serif text-base font-medium">
                <Zap className="w-5 h-5 text-[#D4AF37]" />
                <span>DWTC Same-Day Emergency</span>
              </div>
              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                Dedicated high-priority press slots for emergency exhibition collateral, replacement banners, and last-minute summit brochures delivered to your stand.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Local FAQ Section */}
      <section className="py-20 md:py-28 bg-[#050505] border-b border-[#27272A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-14">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#D4AF37]">
              Common Inquiries
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-light text-white">
              Frequently Asked Questions About Printing in Dubai
            </h2>
            <p className="mt-3 text-sm text-[#A1A1AA] font-light">
              Everything you need to know about turnaround times, paper swatches, and working with GLOSPRINT.
            </p>
          </div>

          <div className="space-y-4">
            {dubaiPrintFaqs.map((faq, index) => (
              <div
                key={index}
                className="p-6 bg-[#0D0D10] border border-[#27272A] rounded-xs space-y-2"
              >
                <h3 className="text-sm font-semibold text-white flex items-start gap-2.5">
                  <HelpCircle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-xs text-[#A1A1AA] leading-relaxed font-light pl-6.5">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Final Local CTA */}
      <section className="py-16 bg-[#0D0D10] border-b border-[#27272A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#141416] border border-[#27272A] rounded-xs p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center md:text-left max-w-2xl">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#D4AF37]">
                Start Your Production
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-white">
                Ready to Print With Dubai&apos;s Artisan Press?
              </h2>
              <p className="text-sm text-[#A1A1AA] font-light">
                Submit your specifications for a precision trade quote within 2 hours, or speak directly with our senior print engineers in Al Quoz.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
              <Link
                href="/request-a-quote"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#F3E5AB] transition-all"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#18181B] text-white text-xs font-semibold uppercase tracking-wider rounded-xs hover:bg-[#27272A] transition-all"
              >
                <span>Visit Showroom</span>
                <MapPin className="w-4 h-4 text-[#D4AF37]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}