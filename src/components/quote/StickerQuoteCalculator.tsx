"use client";

import { useState } from "react";
import { Calculator, CheckCircle2, MessageSquare, Mail, Sparkles, Clock, ShieldCheck, ArrowRight } from "lucide-react";
import { companyInfo } from "@/data/company";

interface StickerQuoteConfig {
  type: string;
  shape: string;
  size: string;
  material: string;
  finish: string;
  quantity: number;
}

const stickerTypes = [
  "Custom Die-Cut Stickers",
  "Waterproof Vinyl Stickers",
  "Custom Logo Stickers",
  "Product Packaging Labels",
  "Holographic Stickers",
  "Sticker Rolls and Sheets",
];

const stickerShapes = [
  "Custom Contour Die-Cut",
  "Circle / Round",
  "Square (Rounded Corners)",
  "Rectangle",
  "Oval",
  "Continuous Roll",
];

const stickerSizes = [
  "2\" x 2\" (50 x 50mm)",
  "3\" x 3\" (75 x 75mm)",
  "4\" x 4\" (100 x 100mm)",
  "5\" x 5\" (125 x 125mm)",
  "Custom Dimension",
];

const stickerMaterials = [
  "Premium Waterproof Vinyl",
  "Prismatic Holographic Film",
  "Clear Transparent BOPP",
  "Matte White Synthetic",
  "Roll Label White BOPP",
  "Metallic Gold / Silver Foil",
];

const stickerFinishes = [
  "High-Gloss UV Protective Coat",
  "Velvet Soft-Touch Matte",
  "Rainbow Holographic Overlaminate",
  "Hot Stamped Gold Foil Accents",
  "Uncoated Writable Finish",
];

const quantities = [50, 100, 250, 500, 1000, 2500, 5000];

export default function StickerQuoteCalculator({ initialType = "Custom Die-Cut Stickers" }: { initialType?: string }) {
  const [config, setConfig] = useState<StickerQuoteConfig>({
    type: initialType,
    shape: "Custom Contour Die-Cut",
    size: "3\" x 3\" (75 x 75mm)",
    material: "Premium Waterproof Vinyl",
    finish: "High-Gloss UV Protective Coat",
    quantity: 250,
  });

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerNotes, setCustomerNotes] = useState("");

  // Base pricing calculation formula for estimation
  const baseRatePerUnit = () => {
    let base = 2.2; // in AED
    if (config.material.includes("Holographic")) base += 0.8;
    if (config.material.includes("Gold")) base += 0.9;
    if (config.finish.includes("Foil")) base += 0.6;
    if (config.size.includes("4\"")) base += 0.8;
    if (config.size.includes("5\"")) base += 1.4;

    // Volume discount tiers
    if (config.quantity >= 5000) return base * 0.35;
    if (config.quantity >= 2500) return base * 0.45;
    if (config.quantity >= 1000) return base * 0.55;
    if (config.quantity >= 500) return base * 0.7;
    if (config.quantity >= 250) return base * 0.85;
    if (config.quantity >= 100) return base * 1.0;
    return base * 1.35;
  };

  const unitPrice = baseRatePerUnit();
  const totalPrice = Math.round(unitPrice * config.quantity);

  const buildQuoteText = () => {
    return `Hello GLOSPRINT! I would like a custom quote for Sticker Printing in Dubai:
• Type: ${config.type}
• Shape: ${config.shape}
• Size: ${config.size}
• Material: ${config.material}
• Finish: ${config.finish}
• Quantity: ${config.quantity} pcs
• Estimated Total: ~AED ${totalPrice}
${customerName ? `• Name: ${customerName}\n` : ""}${customerPhone ? `• Phone: ${customerPhone}\n` : ""}${customerNotes ? `• Notes: ${customerNotes}` : ""}`;
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(buildQuoteText());
    const cleanNumber = companyInfo.phone.replace(/[^0-9]/g, "");
    window.open(`https://wa.me/${cleanNumber}?text=${text}`, "_blank");
  };

  const handleEmail = () => {
    const subject = encodeURIComponent(`Sticker Quote Request - ${config.type} (${config.quantity} pcs)`);
    const body = encodeURIComponent(buildQuoteText());
    window.location.href = `mailto:${companyInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-white border border-[#DED8CE] rounded-3xl p-6 sm:p-10 shadow-2xl">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left Column: Interactive Form Controls */}
        <div className="lg:w-7/12 space-y-6">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B8734E]">
              Interactive Estimator
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-light text-[#14243A]">
              Configure Your Custom Stickers
            </h3>
            <p className="text-xs sm:text-sm text-[#626B75] font-light">
              Select your specifications below for instant price guidance and fast turnaround options.
            </p>
          </div>

          {/* 1. Sticker Category */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#14243A]">
              1. Sticker Category
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {stickerTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setConfig({ ...config, type })}
                  className={`p-2.5 text-xs text-left rounded-xl border transition-all cursor-pointer ${
                    config.type === type
                      ? "bg-[#14243A] text-white border-[#14243A] font-semibold shadow-xs"
                      : "bg-[#FAF8F3] text-[#626B75] border-[#DED8CE] hover:border-[#B8734E] hover:text-[#14243A]"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Shape & Cut Type */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#14243A]">
              2. Shape & Cutline
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {stickerShapes.map((shape) => (
                <button
                  key={shape}
                  type="button"
                  onClick={() => setConfig({ ...config, shape })}
                  className={`p-2.5 text-xs text-left rounded-xl border transition-all cursor-pointer ${
                    config.shape === shape
                      ? "bg-[#B8734E] text-white border-[#B8734E] font-semibold shadow-xs"
                      : "bg-[#FAF8F3] text-[#626B75] border-[#DED8CE] hover:border-[#B8734E] hover:text-[#14243A]"
                  }`}
                >
                  {shape}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Size and Dimensions */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#14243A]">
              3. Size / Dimension
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {stickerSizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setConfig({ ...config, size })}
                  className={`p-2.5 text-xs text-left rounded-xl border transition-all cursor-pointer ${
                    config.size === size
                      ? "bg-[#14243A] text-white border-[#14243A] font-semibold shadow-xs"
                      : "bg-[#FAF8F3] text-[#626B75] border-[#DED8CE] hover:border-[#B8734E] hover:text-[#14243A]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Substrate & Finish */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#14243A]">
                4. Material Substrate
              </label>
              <select
                value={config.material}
                onChange={(e) => setConfig({ ...config, material: e.target.value })}
                className="w-full p-3 text-xs bg-[#FAF8F3] border border-[#DED8CE] rounded-xl text-[#14243A] focus:outline-hidden focus:border-[#B8734E]"
              >
                {stickerMaterials.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#14243A]">
                5. Protective Finish
              </label>
              <select
                value={config.finish}
                onChange={(e) => setConfig({ ...config, finish: e.target.value })}
                className="w-full p-3 text-xs bg-[#FAF8F3] border border-[#DED8CE] rounded-xl text-[#14243A] focus:outline-hidden focus:border-[#B8734E]"
              >
                {stickerFinishes.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 5. Quantity Pills */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#14243A]">
              6. Quantity (Pieces)
            </label>
            <div className="flex flex-wrap gap-2">
              {quantities.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setConfig({ ...config, quantity: q })}
                  className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all cursor-pointer ${
                    config.quantity === q
                      ? "bg-[#14243A] text-white border-[#14243A] shadow-xs"
                      : "bg-[#FAF8F3] text-[#626B75] border-[#DED8CE] hover:border-[#B8734E]"
                  }`}
                >
                  {q.toLocaleString()} pcs
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Live Summary & Direct Quote Submission */}
        <div className="lg:w-5/12 flex flex-col justify-between bg-[#FAF8F3] border border-[#DED8CE] rounded-2xl p-6 sm:p-7 space-y-6">
          <div>
            <div className="flex items-center justify-between border-b border-[#DED8CE] pb-4">
              <div className="space-y-0.5">
                <span className="text-[11px] uppercase tracking-wider text-[#B8734E] font-semibold">
                  Estimate Summary
                </span>
                <h4 className="font-serif text-xl font-medium text-[#14243A]">
                  {config.type}
                </h4>
              </div>
              <div className="text-right">
                <div className="text-2xl font-serif font-semibold text-[#14243A]">
                  AED {totalPrice}
                </div>
                <div className="text-[11px] text-[#626B75]">
                  ~AED {unitPrice.toFixed(2)} / each
                </div>
              </div>
            </div>

            {/* Config Specs breakdown */}
            <div className="py-4 space-y-2 text-xs border-b border-[#DED8CE]">
              <div className="flex justify-between">
                <span className="text-[#626B75]">Shape & Cut:</span>
                <span className="font-medium text-[#14243A]">{config.shape}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#626B75]">Dimension:</span>
                <span className="font-medium text-[#14243A]">{config.size}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#626B75]">Substrate:</span>
                <span className="font-medium text-[#14243A]">{config.material}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#626B75]">Finish:</span>
                <span className="font-medium text-[#14243A]">{config.finish}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#626B75]">Quantity:</span>
                <span className="font-semibold text-[#B8734E]">{config.quantity.toLocaleString()} pcs</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-[#626B75]">Turnaround:</span>
                <span className="font-medium text-[#14243A] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#B8734E]" />
                  <span>24 – 48 Hours in Dubai</span>
                </span>
              </div>
            </div>

            {/* Quick Contact Inputs */}
            <div className="pt-4 space-y-3">
              <input
                type="text"
                placeholder="Your Name (Optional)"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full p-2.5 text-xs bg-white border border-[#DED8CE] rounded-xl text-[#14243A] placeholder-[#626B75]/70 focus:outline-hidden focus:border-[#B8734E]"
              />
              <input
                type="tel"
                placeholder="WhatsApp / Phone Number"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full p-2.5 text-xs bg-white border border-[#DED8CE] rounded-xl text-[#14243A] placeholder-[#626B75]/70 focus:outline-hidden focus:border-[#B8734E]"
              />
              <input
                type="text"
                placeholder="Artwork details or instructions (Optional)"
                value={customerNotes}
                onChange={(e) => setCustomerNotes(e.target.value)}
                className="w-full p-2.5 text-xs bg-white border border-[#DED8CE] rounded-xl text-[#14243A] placeholder-[#626B75]/70 focus:outline-hidden focus:border-[#B8734E]"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={handleWhatsApp}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#B8734E] hover:bg-[#9A5C3C] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Send Configuration via WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={handleEmail}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-[#EEEAE2] text-[#14243A] border border-[#DED8CE] text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#B8734E]" />
              <span>Email This Quote Request</span>
            </button>
          </div>

          {/* Trust Guarantees */}
          <div className="pt-2 border-t border-[#DED8CE] flex items-center justify-around text-[11px] text-[#626B75]">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#B8734E]" />
              <span>Free Prepress Check</span>
            </span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B8734E]" />
              <span>100% Color Guarantee</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}