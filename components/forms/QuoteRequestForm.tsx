"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { MessageSquare, Mail, CheckCircle2, ShieldCheck, Zap, Sparkles, AlertCircle } from "lucide-react";
import { services } from "@/data/services";
import { QuoteFormData, createQuoteWhatsAppUrl, createQuoteMailtoUrl } from "@/lib/whatsapp";
import { trackQuoteSubmission } from "@/lib/analytics";

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  quantity?: string;
}

export default function QuoteRequestForm() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service") || "";

  const [formData, setFormData] = useState<QuoteFormData>(() => ({
    fullName: "",
    email: "",
    phone: "",
    service: preselectedService || "Business Card Printing",
    quantity: "250",
    size: "Standard",
    paperPreference: "450gsm Velvet Soft-Touch Board",
    finishingPreference: "Champagne Gold Foil",
    urgency: "Standard (2-4 Days)",
    notes: "",
  }));

  const [errors, setErrors] = useState<FormErrors>({});
  const [lastAction, setLastAction] = useState<"whatsapp" | "email" | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your name.";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Name must be at least 2 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone / WhatsApp.";
    } else if (formData.phone.trim().replace(/[^0-9]/g, "").length < 7) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!formData.quantity) {
      newErrors.quantity = "Please choose a quantity.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Track quotation conversion (Strictly NO PII)
    trackQuoteSubmission({
      service: formData.service,
      quantity: formData.quantity,
      urgency: formData.urgency,
      method: "whatsapp",
    });

    const url = createQuoteWhatsAppUrl(formData);
    setLastAction("whatsapp");
    window.open(url, "_blank");
  };

  const handleSubmitMailto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Track quotation conversion (Strictly NO PII)
    trackQuoteSubmission({
      service: formData.service,
      quantity: formData.quantity,
      urgency: formData.urgency,
      method: "email",
    });

    const url = createQuoteMailtoUrl(formData);
    setLastAction("email");
    window.location.href = url;
  };

  return (
    <div className="bg-[#141416] p-8 sm:p-12 border border-[#27272A] rounded-xs shadow-2xl space-y-8">
      {/* Title & Introductory Text */}
      <div className="border-b border-[#27272A] pb-6 space-y-2">
        <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF37]">
          Bespoke Estimation
        </span>
        <h2 className="text-2xl sm:text-3xl font-light font-serif text-white">
          Request a Custom Printing Quotation
        </h2>
        <p className="text-sm text-[#A1A1AA] font-light leading-relaxed">
          Specify your print requirements below. We provide fast, accurate pricing within 1 to 2 business hours during Dubai working hours.
        </p>
      </div>

      {lastAction && (
        <div className="p-4 bg-[#0D0D10] border border-[#27272A] rounded-xs flex items-start gap-3 text-white text-sm">
          <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold">
              {lastAction === "whatsapp"
                ? "Launching your pre-filled WhatsApp inquiry..."
                : "Launching your pre-formatted email draft..."}
            </p>
            <p className="text-xs text-[#D4AF37]">
              Your detailed printing parameters have been compiled. Simply press send in the opened window.
            </p>
          </div>
        </div>
      )}

      {Object.keys(errors).length > 0 && (
        <div className="p-4 bg-[#FBEDE9] border border-[#E7C4BA] rounded-xs flex items-start gap-2.5 text-[#9E3B2D] text-xs">
          <AlertCircle className="w-4 h-4 text-[#9E3B2D] shrink-0 mt-0.5" />
          <span>Please fill in the required contact information below.</span>
        </div>
      )}

      <form className="space-y-6" noValidate>
        {/* Customer Contact Details */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white border-l-2 border-[#D4AF37] pl-3">
            1. Contact Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Sarah Jenkins"
                value={formData.fullName}
                onChange={(e) => {
                  setFormData({ ...formData, fullName: e.target.value });
                  if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                }}
                className={`w-full px-4 py-3 bg-[#0D0D10] border rounded-xs text-sm text-white placeholder:text-[#A1A1AA] focus:outline-hidden transition-colors ${
                  errors.fullName
                    ? "border-[#C2705A] focus:border-[#9E3B2D]"
                    : "border-[#27272A] focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/40"
                }`}
              />
              {errors.fullName && <p className="mt-1 text-xs text-[#9E3B2D]">{errors.fullName}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2">
                Email Address *
              </label>
              <input
                type="email"
                required
                placeholder="s.jenkins@company.ae"
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: undefined });
                }}
                className={`w-full px-4 py-3 bg-[#0D0D10] border rounded-xs text-sm text-white placeholder:text-[#A1A1AA] focus:outline-hidden transition-colors ${
                  errors.email
                    ? "border-[#C2705A] focus:border-[#9E3B2D]"
                    : "border-[#27272A] focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/40"
                }`}
              />
              {errors.email && <p className="mt-1 text-xs text-[#9E3B2D]">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                placeholder="+971 50 123 4567"
                value={formData.phone}
                onChange={(e) => {
                  setFormData({ ...formData, phone: e.target.value });
                  if (errors.phone) setErrors({ ...errors, phone: undefined });
                }}
                className={`w-full px-4 py-3 bg-[#0D0D10] border rounded-xs text-sm text-white placeholder:text-[#A1A1AA] focus:outline-hidden transition-colors ${
                  errors.phone
                    ? "border-[#C2705A] focus:border-[#9E3B2D]"
                    : "border-[#27272A] focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/40"
                }`}
              />
              {errors.phone && <p className="mt-1 text-xs text-[#9E3B2D]">{errors.phone}</p>}
            </div>
          </div>
        </div>

        {/* Project Specifics */}
        <div className="space-y-4 pt-4 border-t border-[#27272A]">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white border-l-2 border-[#D4AF37] pl-3">
            2. Print Specifications
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2">
                Service Required *
              </label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-4 py-3 bg-[#0D0D10] border border-[#27272A] rounded-xs text-sm text-white focus:outline-hidden focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/40"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.name} className="bg-[#141416] text-white">
                    {s.name}
                  </option>
                ))}
                <option value="Bespoke Luxury Packaging" className="bg-[#141416] text-white">Bespoke Luxury Packaging</option>
                <option value="Custom Signage & Fabrication" className="bg-[#141416] text-white">Custom Signage & Fabrication</option>
                <option value="Other / Multi-Item Suite" className="bg-[#141416] text-white">Other / Multi-Item Suite</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2">
                Estimated Quantity *
              </label>
              <select
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                className="w-full px-4 py-3 bg-[#0D0D10] border border-[#27272A] rounded-xs text-sm text-white focus:outline-hidden focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/40"
              >
                <option value="50" className="bg-[#141416] text-white">50 Units</option>
                <option value="100" className="bg-[#141416] text-white">100 Units</option>
                <option value="250" className="bg-[#141416] text-white">250 Units</option>
                <option value="500" className="bg-[#141416] text-white">500 Units</option>
                <option value="1,000" className="bg-[#141416] text-white">1,000 Units</option>
                <option value="2,500" className="bg-[#141416] text-white">2,500 Units</option>
                <option value="5,000" className="bg-[#141416] text-white">5,000 Units</option>
                <option value="10,000+" className="bg-[#141416] text-white">10,000+ Units (Enterprise Bulk)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2">
                Dimensions / Size
              </label>
              <input
                type="text"
                placeholder="e.g. Standard UAE, A4, or 25x20x10cm"
                value={formData.size}
                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                className="w-full px-4 py-3 bg-[#0D0D10] border border-[#27272A] rounded-xs text-sm text-white placeholder:text-[#A1A1AA] focus:outline-hidden focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/40"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2">
                Paper / Material Preference
              </label>
              <select
                value={formData.paperPreference}
                onChange={(e) => setFormData({ ...formData, paperPreference: e.target.value })}
                className="w-full px-4 py-3 bg-[#0D0D10] border border-[#27272A] rounded-xs text-sm text-white focus:outline-hidden focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/40"
              >
                <option value="450gsm Velvet Soft-Touch Board" className="bg-[#141416] text-white">450gsm Velvet Soft-Touch Board</option>
                <option value="600gsm Cotton Triplex Board" className="bg-[#141416] text-white">600gsm Cotton Triplex Board</option>
                <option value="350gsm Silk Coated Artboard" className="bg-[#141416] text-white">350gsm Silk Coated Artboard</option>
                <option value="170gsm Silk / Gloss Text" className="bg-[#141416] text-white">170gsm Silk / Gloss Text</option>
                <option value="Handmade Italian Textured Paper" className="bg-[#141416] text-white">Handmade Italian Textured Paper</option>
                <option value="1800gsm Rigid Core Greyboard" className="bg-[#141416] text-white">1800gsm Rigid Core Greyboard</option>
                <option value="Waterproof Polypropylene (BOPP)" className="bg-[#141416] text-white">Waterproof Polypropylene (BOPP)</option>
                <option value="Cast Acrylic / Stainless Steel" className="bg-[#141416] text-white">Cast Acrylic / Stainless Steel</option>
                <option value="Recommend Best Material" className="bg-[#141416] text-white">Recommend Best Material for My Budget</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2">
                Luxury Finishes Desired
              </label>
              <select
                value={formData.finishingPreference}
                onChange={(e) => setFormData({ ...formData, finishingPreference: e.target.value })}
                className="w-full px-4 py-3 bg-[#0D0D10] border border-[#27272A] rounded-xs text-sm text-white focus:outline-hidden focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/40"
              >
                <option value="Champagne Gold Hot Foil" className="bg-[#141416] text-white">Champagne Gold Hot Foil</option>
                <option value="Silver Mirror Foil" className="bg-[#141416] text-white">Silver Mirror Foil</option>
                <option value="3D Raised Spot UV" className="bg-[#141416] text-white">3D Raised Spot UV</option>
                <option value="Blind Debossing / Embossing" className="bg-[#141416] text-white">Blind Debossing / Embossing</option>
                <option value="Beveled Gold Edge Gilding" className="bg-[#141416] text-white">Beveled Gold Edge Gilding</option>
                <option value="Soft-Touch Velvet Matte Lamination" className="bg-[#141416] text-white">Soft-Touch Velvet Matte Lamination</option>
                <option value="Multiple Finishes (Foil + Spot UV)" className="bg-[#141416] text-white">Multiple Finishes (Foil + Spot UV)</option>
                <option value="Standard Clean Matte / Gloss" className="bg-[#141416] text-white">Standard Clean Matte / Gloss</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2">
                Target Timeline
              </label>
              <select
                value={formData.urgency}
                onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                className="w-full px-4 py-3 bg-[#0D0D10] border border-[#27272A] rounded-xs text-sm text-white focus:outline-hidden focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/40"
              >
                <option value="Standard (2-4 Days)" className="bg-[#141416] text-white">Standard (2 – 4 Days)</option>
                <option value="Express (24-48 Hours)" className="bg-[#141416] text-white">Express (24 – 48 Hours)</option>
                <option value="Urgent Same-Day Emergency" className="bg-[#141416] text-white">Urgent Same-Day Emergency</option>
                <option value="Flexible / Forward Planning" className="bg-[#141416] text-white">Flexible / Forward Planning</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2">
              Additional Instructions / Special Requests
            </label>
            <textarea
              rows={3}
              placeholder="Provide any additional specifications: e.g. Pantone codes, foil placement, packaging insert requirements, or multi-item suites..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-4 py-3 bg-[#0D0D10] border border-[#27272A] rounded-xs text-sm text-white placeholder:text-[#A1A1AA] focus:outline-hidden focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/40 resize-none"
            />
          </div>
        </div>

        {/* Transmission Buttons */}
        <div className="pt-4 border-t border-[#27272A] space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={handleSubmitWhatsApp}
              className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#18181B] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-xs hover:bg-[#D4AF37] transition-all cursor-pointer shadow-xs"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Submit via WhatsApp (Fastest)</span>
            </button>

            <button
              type="button"
              onClick={handleSubmitMailto}
              className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#18181B] text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xs hover:bg-[#D4AF37] transition-all cursor-pointer border border-[#D4AF37] shadow-xs"
            >
              <Mail className="w-4 h-4" />
              <span>Submit via Email</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#A1A1AA] pt-2">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>No Spam Guarantee</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#D4AF37]" />
              <span>Fast Dubai Response</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>Free Pre-Press Artwork Check</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
