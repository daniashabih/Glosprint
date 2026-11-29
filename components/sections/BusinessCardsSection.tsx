import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

interface BusinessCardType {
  id: string;
  name: string;
  finishType: string;
  paperStock: string;
  description: string;
  image: string;
  tag: string;
  href: string;
  features: string[];
}

const businessCardCards: BusinessCardType[] = [
  {
    id: "luxury-matte",
    name: "Luxury Matte Business Cards",
    finishType: "Velvet Soft-Touch Lamination",
    paperStock: "450 GSM Heavy Artboard",
    description: "Fingerprint-resistant velvet coating offering an ultra-smooth tactile touch that softens ambient light and deepens dark ink tones.",
    image: "/images/cards/luxury-matte.jpg",
    tag: "Executive Standard",
    href: "/products/premium-matte-business-cards",
    features: ["Anti-scratch velvet barrier", "Deep saturated color tones", "Optional 3mm rounded corners"],
  },
  {
    id: "spot-uv",
    name: "Spot UV Business Cards",
    finishType: "Raised 3D High-Gloss Polymer",
    paperStock: "450 GSM Matte Laminated Board",
    description: "High-contrast dimensional gloss applied selectively over logos or typography, creating an irresistible tactile and visual contrast.",
    image: "/images/cards/spot-uv.jpg",
    tag: "High Contrast",
    href: "/products/soft-touch-business-cards",
    features: ["50-micron raised 3D height", "Mirror gloss reflection", "Stunning over dark palettes"],
  },
  {
    id: "embossed",
    name: "Embossed Business Cards",
    finishType: "Deep Letterpress Blind Emboss",
    paperStock: "600 GSM 100% Pure Cotton",
    description: "Crisp sculptural dimensional impression pressed deep into plush cotton paper fibers without ink, highlighting pure artisanal craftsmanship.",
    image: "/images/cards/embossed.jpg",
    tag: "Artisanal Letterpress",
    href: "/products/embossed-business-cards",
    features: ["Deep sculptural deboss/emboss", "Heavy unbleached cotton fibers", "Authentic vintage press feel"],
  },
  {
    id: "foil-stamped",
    name: "Foil-Stamped Business Cards",
    finishType: "Hot Foil Stamping (Gold/Copper)",
    paperStock: "500 GSM Color-Core Board",
    description: "Metallic foil heat-fused onto rich cardstock for an unmistakable, prestigious mirror reflection in Champagne Gold, Copper, or Rose Gold.",
    image: "/images/cards/foil-stamped.jpg",
    tag: "Prestige Metallic",
    href: "/products/luxury-foil-business-cards",
    features: ["German foil die technology", "Razor-sharp serif registration", "Available in 12 metallic foils"],
  },
  {
    id: "minimalist",
    name: "Minimalist Business Cards",
    finishType: "Precision Swiss Typography",
    paperStock: "400 GSM Uncoated Natural White",
    description: "Subtle elegance with generous negative space, refined typography, and ultra-clean machine die-cut edges that speak volumes.",
    image: "/images/cards/minimalist.jpg",
    tag: "Modern Swiss",
    href: "/products/standard-business-cards",
    features: ["Subtle organic paper tooth", "Flawless monochrome contrast", "Contemporary executive aesthetic"],
  },
  {
    id: "textured-cotton",
    name: "Premium Textured Business Cards",
    finishType: "Gilded Edges & Linen Texture",
    paperStock: "700 GSM Multi-Layer Triplex",
    description: "Substantial multi-layer board with a visible colored or hand-gilded copper edge, combining luxury tactile linen paper with executive heft.",
    image: "/images/cards/textured-cotton.jpg",
    tag: "Luxury Triplex",
    href: "/services/business-card-printing",
    features: ["Hand-gilded metallic edges", "Textured Italian linen finish", "Rigid 700 GSM sandwich core"],
  },
];

export default function BusinessCardsSection() {
  return (
    <section className="bg-[#0D0D10] py-14 sm:py-20 md:py-28 border-b border-[#27272A]" id="business-cards-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2.5 sm:gap-3">
            <span className="h-px w-10 sm:w-16 bg-[#D4AF37]/60" />
            <span className="text-[10px] xs:text-[11px] font-bold uppercase tracking-[0.24em] sm:tracking-[0.28em] text-[#D4AF37]">
              Bespoke Corporate Cards
            </span>
            <span className="h-px w-10 sm:w-16 bg-[#D4AF37]/60" />
          </div>

          <h2 className="mt-3 sm:mt-4 font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            Luxury Business Card Printing in Dubai: <span className="font-normal text-[#D4AF37]">Prestige Cards.</span>
          </h2>

          <p className="mt-3 sm:mt-4 text-xs xs:text-sm sm:text-base text-[#A1A1AA] leading-relaxed font-light">
            Make every executive introduction memorable with professionally printed luxury business cards tailored to your brand in Dubai and across the UAE.
          </p>
        </div>

        {/* 6 Realistic Business Card Photography Cards */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {businessCardCards.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="group flex flex-col rounded-2xl border border-[#27272A] bg-[#141416] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D4AF37] hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.22)]"
            >
              {/* Product Photography Container */}
              <div className="relative aspect-4/3 w-full overflow-hidden bg-[#050505]">
                <Image
                  src={card.image}
                  alt={`Bespoke ${card.name} in Dubai — ${card.finishType} on ${card.paperStock}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Floating Tag */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#050505]/95 backdrop-blur-xs text-[11px] font-bold text-white border border-[#27272A] shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                    {card.tag}
                  </span>
                </div>

                {/* Substrate Tag */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-black/85 backdrop-blur-xs px-2.5 py-1 rounded-xs border border-white/20">
                    {card.paperStock}
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-[#F3E5AB]">
                    <span>Configure {card.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-5 sm:p-6 lg:p-7 flex flex-col flex-1 justify-between bg-[#141416]">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl lg:text-2xl font-medium text-white transition-colors group-hover:text-[#D4AF37]">
                    {card.name}
                  </h3>

                  <p className="text-[11px] sm:text-xs font-semibold text-[#D4AF37] uppercase tracking-wider mt-1.5 mb-2.5">
                    {card.finishType}
                  </p>

                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed font-light mb-4 sm:mb-5">
                    {card.description}
                  </p>
                </div>

                {/* Specification Highlights */}
                <div className="pt-3.5 sm:pt-4 border-t border-[#27272A]/60 space-y-1.5">
                  {card.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Card Action Link */}
                <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-[#27272A]/60 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-white group-hover:text-[#D4AF37] transition-colors">
                  <span>Explore {card.name} Finishes</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-[#D4AF37]" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Finishing Swatch Bar */}
        <div className="mt-10 sm:mt-14 p-5 sm:p-8 rounded-2xl bg-[#141416] border border-[#27272A] flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-6 shadow-sm">
          <div className="space-y-1 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              <Sparkles className="w-4 h-4" />
              <span>Complimentary Paper Swatch Box</span>
            </div>
            <h4 className="font-serif text-lg sm:text-xl font-medium text-white">
              Experience Our 350-700 GSM Cardstocks in Person
            </h4>
            <p className="text-xs sm:text-sm text-[#A1A1AA] font-light">
              Request our luxury print swatch kit delivered to your Dubai office, featuring hot foil samples, spot UV, and edge gilding.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0 w-full sm:w-auto">
            <Link
              href="/request-a-quote?category=business-cards"
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] gap-2 px-6 py-3.5 rounded-full bg-[#18181B] hover:bg-[#D4AF37] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md text-center"
            >
              <span>Order Business Cards</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
