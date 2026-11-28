import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2, Layers } from "lucide-react";

interface BusinessCardType {
  id: string;
  name: string;
  finishType: string;
  paperStock: string;
  description: string;
  image: string;
  tag: string;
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
    features: ["Hand-gilded metallic edges", "Textured Italian linen finish", "Rigid 700 GSM sandwich core"],
  },
];

export default function BusinessCardsSection() {
  return (
    <section className="bg-[#EEEAE2] py-20 md:py-28 border-b border-[#DED8CE]" id="business-cards-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#B8734E]/60 sm:w-16" />
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#B8734E]">
              Bespoke Corporate Cards
            </span>
            <span className="h-px w-12 bg-[#B8734E]/60 sm:w-16" />
          </div>

          <h2 className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl font-light text-[#14243A] tracking-tight leading-tight">
            First Impressions Start with a <span className="font-normal text-[#B8734E]">Business Card.</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#626B75] leading-relaxed">
            Make every introduction memorable with professionally printed business cards designed to reflect your brand.
          </p>
        </div>

        {/* 6 Realistic Business Card Photography Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {businessCardCards.map((card) => (
            <Link
              key={card.id}
              href="/products/standard-business-cards"
              className="group flex flex-col rounded-2xl border border-[#DED8CE] bg-[#FFFFFF] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B8734E] hover:shadow-[0_24px_48px_-20px_rgba(20,36,58,0.22)]"
            >
              {/* Product Photography Container */}
              <div className="relative aspect-4/3 w-full overflow-hidden bg-[#FAF8F3]">
                <Image
                  src={card.image}
                  alt={`Glosprint ${card.name} in Dubai`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14243A]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Floating Tag */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F3]/95 backdrop-blur-xs text-[11px] font-bold text-[#14243A] border border-[#DED8CE] shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B8734E]" />
                    {card.tag}
                  </span>
                </div>

                {/* Substrate Tag */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-[#14243A]/85 backdrop-blur-xs px-2.5 py-1 rounded-xs border border-white/20">
                    {card.paperStock}
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-[#C98A63]">
                    <span>Configure Card</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between bg-[#FFFFFF]">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#14243A] transition-colors group-hover:text-[#B8734E]">
                    {card.name}
                  </h3>

                  <p className="text-xs font-semibold text-[#B8734E] uppercase tracking-wider mt-1.5 mb-3">
                    {card.finishType}
                  </p>

                  <p className="text-sm text-[#626B75] leading-relaxed font-light mb-5">
                    {card.description}
                  </p>
                </div>

                {/* Specification Highlights */}
                <div className="pt-4 border-t border-[#DED8CE]/60 space-y-1.5">
                  {card.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#626B75]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#B8734E] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Card Action Link */}
                <div className="mt-6 pt-4 border-t border-[#DED8CE]/60 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#14243A] group-hover:text-[#B8734E] transition-colors">
                  <span>Explore Paper Stocks & Finishes</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-[#B8734E]" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Finishing Swatch Bar */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#DED8CE] flex flex-col lg:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-bold uppercase tracking-widest text-[#B8734E]">
              <Sparkles className="w-4 h-4" />
              <span>Complimentary Paper Swatch Box</span>
            </div>
            <h4 className="font-serif text-lg sm:text-xl font-medium text-[#14243A]">
              Experience Our 350-700 GSM Cardstocks in Person
            </h4>
            <p className="text-xs sm:text-sm text-[#626B75]">
              Request our luxury print swatch kit delivered to your Dubai office, featuring hot foil samples, spot UV, and edge gilding.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/request-a-quote?category=business-cards"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#14243A] hover:bg-[#B8734E] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
            >
              <span>Order Business Cards</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
