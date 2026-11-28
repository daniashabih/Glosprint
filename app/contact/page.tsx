import { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageSquare, ArrowUpRight, Navigation } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ContactForm from "@/components/forms/ContactForm";
import { companyInfo } from "@/data/company";
import { createWhatsAppChatUrl } from "@/lib/whatsapp";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us | GLOSPRINT — Printing Press Dubai",
  description:
    "Contact GLOSPRINT in Dubai for quotations and consultations. Located in Al Quoz Industrial 3. Call +971 4 345 8921 or message our WhatsApp team.",
  canonicalPath: "/contact",
  keywords: [
    "Contact Printing Press Dubai",
    "GLOSPRINT Dubai Phone Number",
    "Printing Press Al Quoz",
    "Dubai Printing WhatsApp",
  ],
});

export default function ContactPage() {
  const whatsappUrl = createWhatsAppChatUrl();
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${companyInfo.geo.latitude},${companyInfo.geo.longitude}`;

  return (
    <>
      {/* Page Header */}
      <div className="bg-[#0D0D10] border-b border-[#27272A] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "Contact", url: "/contact" }]} />
          
          <div className="mt-6 max-w-3xl">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#D4AF37]">
              Direct Engagement
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-light text-white font-serif leading-tight">
              Contact GLOSPRINT
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#A1A1AA] font-light leading-relaxed">
              Visit our Al Quoz printing atelier, schedule an executive paper consultation, or submit your specifications for immediate pricing.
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
                    <MessageSquare className="w-5 h-5" />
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
                  className="inline-flex items-center justify-center gap-2 w-full py-3 bg-[#18181B] text-white text-xs font-semibold uppercase tracking-wider rounded-xs hover:bg-[#D4AF37] transition-all"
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
                      Facility & Showroom
                    </h4>
                    <p className="text-sm font-medium text-white">
                      {companyInfo.address.street}
                    </p>
                    <p className="text-xs text-[#A1A1AA]">
                      {companyInfo.address.neighborhood}, {companyInfo.address.city}, {companyInfo.address.country}
                    </p>
                  </div>
                </div>

                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4AF37] hover:text-[#AA7C11] hover:underline pt-1"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Open in Google Maps</span>
                </a>
              </div>

              {/* Phone & Email */}
              <div className="p-6 bg-[#141416] border border-[#27272A] rounded-xs space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xs bg-[#0D0D10] border border-[#27272A] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                      Landline
                    </h4>
                    <a href={`tel:${companyInfo.phone}`} className="text-sm font-medium text-white hover:text-[#D4AF37] transition-colors">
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
                      Electronic Mail
                    </h4>
                    <a href={`mailto:${companyInfo.email}`} className="text-sm font-medium text-white hover:text-[#D4AF37] transition-colors">
                      {companyInfo.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="p-6 bg-[#141416] border border-[#27272A] rounded-xs space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xs bg-[#0D0D10] border border-[#27272A] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                      Operating Hours
                    </h4>
                    <p className="text-sm font-medium text-white">
                      {companyInfo.openingHours[0].days}
                    </p>
                    <p className="text-xs text-[#A1A1AA]">
                      {companyInfo.openingHours[0].hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Visual Card */}
      <section className="py-16 bg-[#0D0D10] border-b border-[#27272A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#141416] border border-[#27272A] rounded-xs p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#D4AF37]">
                Visit Our Showroom
              </span>
              <h3 className="text-xl font-medium font-serif text-white">
                Touch Our Sample Swatches in Al Quoz, Dubai
              </h3>
              <p className="text-sm text-[#A1A1AA] font-light max-w-xl">
                We invite corporate marketing teams, luxury founders, and creative agencies to browse hundreds of paperboards, foils, and binding samples.
              </p>
            </div>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#18181B] text-white text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#D4AF37] transition-all shrink-0"
            >
              <Navigation className="w-4 h-4 text-white" />
              <span>Get GPS Directions</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
