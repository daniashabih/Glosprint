import { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  ArrowUpRight,
  Navigation,
  Truck,
  Building,
  Layers,
  CheckCircle2,
} from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ContactForm from "@/components/forms/ContactForm";
import JsonLd from "@/components/seo/JsonLd";
import { companyInfo } from "@/data/company";
import { createWhatsAppChatUrl } from "@/lib/whatsapp";
import { buildMetadata } from "@/lib/seo";
import { createContactPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Contact GLOSPRINT | Printing Press in Dubai, UAE",
  description:
    "Contact GLOSPRINT in Al Quoz, Dubai for commercial print quotes and paper consultations. Call +971 4 345 8921 or chat on WhatsApp. Visit our showroom.",
  canonicalPath: "/contact",
  keywords: [
    "Contact Printing Press Dubai",
    "GLOSPRINT Dubai Phone Number",
    "Printing Press Al Quoz",
    "Dubai Printing WhatsApp",
    "Printing Press Near Me Dubai",
    "Al Quoz Printing Shop Address",
  ],
});

export default function ContactPage() {
  const whatsappUrl = createWhatsAppChatUrl();
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${companyInfo.geo.latitude},${companyInfo.geo.longitude}`;
  const contactSchema = createContactPageSchema();

  return (
    <>
      <JsonLd data={contactSchema} />

      {/* Page Header */}
      <div className="bg-[#0D0D10] border-b border-[#27272A] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "Contact", url: "/contact" }]} />
          
          <div className="mt-6 max-w-3xl">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#D4AF37]">
              Dubai Production Facility &amp; Consultations
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-light text-white font-serif leading-tight">
              Contact GLOSPRINT: Printing Press in Al Quoz, Dubai
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#A1A1AA] font-light leading-relaxed">
              Visit our Al Quoz industrial printing atelier, schedule an executive paper consultation, or submit your specifications for immediate trade quotation across Dubai and the UAE.
            </p>
          </div>
        </div>
      </div>

      {/* Main Contact Section */}
      <section className="py-20 md:py-28 bg-[#050505] border-b border-[#27272A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            {/* Right Column: Direct Contact Information Cards */}
            <div className="lg:col-span-5 space-y-6">
              {/* Direct WhatsApp Callout */}
              <div className="p-6 bg-[#141416] border border-[#27272A] rounded-xs space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xs bg-[#18181B] text-white flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wide">
                      Instant WhatsApp Channel
                    </h3>
                    <p className="text-xs text-[#A1A1AA]">
                      Typically responds in under 15 minutes
                    </p>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-analytics-location="contact_page"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 bg-[#18181B] text-white text-xs font-semibold uppercase tracking-wider rounded-xs hover:bg-[#D4AF37] hover:text-black transition-all"
                >
                  <span>Chat With Print Consultant</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Physical Address Card */}
              <div className="p-6 bg-[#141416] border border-[#27272A] rounded-xs space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xs bg-[#0D0D10] border border-[#27272A] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                      Facility &amp; Showroom
                    </h4>
                    <p className="text-sm font-medium text-white">
                      {companyInfo.address.street}
                    </p>
                    <p className="text-xs text-[#A1A1AA]">
                      {companyInfo.address.neighborhood}, {companyInfo.address.city}, {companyInfo.address.country}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-4">
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4AF37] hover:text-[#AA7C11] hover:underline"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Open in Google Maps</span>
                  </a>
                  <span className="text-xs text-[#52525B]">&bull;</span>
                  <Link
                    href="/dubai-printing-press"
                    className="text-xs font-medium text-[#A1A1AA] hover:text-[#D4AF37] transition-colors"
                  >
                    Dubai Service Areas
                  </Link>
                </div>
              </div>

              {/* Phone & Email */}
              <div className="p-6 bg-[#141416] border border-[#27272A] rounded-xs space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xs bg-[#0D0D10] border border-[#27272A] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                      Direct Telephone Line
                    </h4>
                    <a
                      href={`tel:${companyInfo.phone}`}
                      data-analytics-location="contact_page"
                      className="text-sm font-medium text-white hover:text-[#D4AF37] transition-colors"
                    >
                      {companyInfo.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-[#27272A]">
                  <div className="w-10 h-10 rounded-xs bg-[#0D0D10] border border-[#27272A] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                      Quotations &amp; Artwork
                    </h4>
                    <a href={`mailto:${companyInfo.quoteEmail}`} className="text-sm font-medium text-white hover:text-[#D4AF37] transition-colors">
                      {companyInfo.quoteEmail}
                    </a>
                  </div>
                </div>
              </div>

              {/* Verified Business Hours */}
              <div className="p-6 bg-[#141416] border border-[#27272A] rounded-xs space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xs bg-[#0D0D10] border border-[#27272A] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                      Verified Operating Hours (GST)
                    </h4>
                    <p className="text-sm font-medium text-white">
                      {companyInfo.openingHours[0].days}: {companyInfo.openingHours[0].hours}
                    </p>
                    <p className="text-xs text-[#A1A1AA]">
                      {companyInfo.openingHours[1].days}: {companyInfo.openingHours[1].hours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Local Links */}
              <div className="p-5 bg-[#0D0D10] border border-[#27272A] rounded-xs">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-3">
                  Local Print Solutions
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <Link href="/services/business-card-printing" className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors">
                    &rarr; Business Cards Dubai
                  </Link>
                  <Link href="/services/sticker-label-printing" className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors">
                    &rarr; Sticker Printing UAE
                  </Link>
                  <Link href="/services/packaging-printing" className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors">
                    &rarr; Luxury Box Packaging
                  </Link>
                  <Link href="/services/large-format-printing" className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors">
                    &rarr; DWTC Banners &amp; Signs
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Interactive Google Maps Embed & Facility Access */}
      <section className="py-16 md:py-24 bg-[#0D0D10] border-b border-[#27272A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-10 text-center md:text-left">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#D4AF37]">
              Interactive Location Map &amp; Directions
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-serif text-white">
              Visit Our Al Quoz Facility or Collect Your Proofs
            </h2>
            <p className="mt-2 text-sm text-[#A1A1AA] font-light max-w-2xl">
              Conveniently located in Al Quoz Industrial Area 3, Dubai, with direct arterial access to Sheikh Zayed Road and Al Khail Road.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Embedded Google Map */}
            <div className="lg:col-span-7 rounded-xs overflow-hidden border border-[#27272A] bg-[#141416] min-h-[360px] sm:min-h-[420px] relative">
              <iframe
                src="https://maps.google.com/maps?q=25.1328,55.2341&hl=en&z=15&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "380px" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="GLOSPRINT Printing Press Dubai Google Map Location"
                className="w-full h-full"
              />
            </div>

            {/* Directions & Logistics Details */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-5 bg-[#141416] border border-[#27272A] rounded-xs p-6 md:p-8">
              
              <div className="space-y-4">
                <h3 className="text-lg font-serif font-medium text-white flex items-center gap-2">
                  <Building className="w-5 h-5 text-[#D4AF37]" />
                  <span>Atelier Access &amp; Logistics</span>
                </h3>

                <ul className="space-y-3.5 text-xs text-[#A1A1AA]">
                  <li className="flex items-start gap-2.5">
                    <Navigation className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Arterial Road Access:</strong> Direct entry via Sheikh Zayed Road (Exit 43 - Al Manara) and Al Khail Road (D68 - Al Marabea St).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Parking &amp; Loading:</strong> Dedicated visitor parking spots directly outside Unit 14, plus commercial loading docks for bulk pickups.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Layers className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Sample Swatch Library:</strong> In-person inspection of 200+ European artboards, cotton papers, hot foil swatches, and unprinted white CAD prototypes.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Truck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Courier Dispatch:</strong> Express same-day delivery to DIFC, Downtown, Business Bay, DWTC, and next-day courier across Abu Dhabi &amp; all UAE Emirates.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-[#27272A] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#F3E5AB] transition-all"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get GPS Directions</span>
                </a>

                <Link
                  href="/dubai-printing-press"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#18181B] text-white text-xs font-semibold uppercase tracking-wider rounded-xs hover:bg-[#27272A] transition-all"
                >
                  <span>Dubai Printing Guide</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </Link>
              </div>

            </div>

          </div>

        </div>
      </section>
    </>
  );
}