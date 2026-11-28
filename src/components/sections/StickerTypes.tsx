import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Droplets, SunMedium, Layers, ShieldCheck } from "lucide-react";

interface StickerItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  material: string;
  image: string;
  badge: string;
  features: string[];
}

const stickerItems: StickerItem[] = [
  {
    id: "die-cut-stickers",
    name: "Die-Cut Stickers",
    tagline: "Precision-cut to your exact artwork silhouette",
    description: "Custom cut to the exact contours of your logo or graphic design with a clean white or clear backing.",
    material: "100μm Premium Cast Vinyl",
    image: "/stickers/1.jpg",
    badge: "Most Popular",
    features: ["Laser-precise contour cut", "Easy-peel paper backing", "Scratch-resistant lamination"],
  },
  {
    id: "waterproof-stickers",
    name: "Waterproof Stickers",
    tagline: "Engineered for bottles, outdoor gear & harsh climates",
    description: "100% waterproof and dishwasher-safe vinyl stickers tested to withstand extreme heat, moisture, and sunlight.",
    material: "Weatherproof Polymer Vinyl",
    image: "/stickers/6.jpg",
    badge: "Heavy Duty",
    features: ["Dishwasher & outdoor proof", "UV-resistant fade protection", "Strong permanent adhesive"],
  },
  {
    id: "holographic-stickers",
    name: "Holographic Stickers",
    tagline: "Eye-catching iridescent rainbow spectrum sheen",
    description: "Shimmering metallic film that catches moving light with a mesmerizing iridescent prism effect.",
    material: "Multi-Reflective Rainbow Foil",
    image: "/stickers/4.jpg",
    badge: "Trending Finish",
    features: ["Prism light reflections", "Ultra-vibrant color contrast", "Waterproof protective coat"],
  },
  {
    id: "logo-stickers",
    name: "Logo Stickers",
    tagline: "Circle, square, oval, or custom branded sheets",
    description: "The essential promotional giveaway for packaging seals, laptop lids, retail bags, and trade events.",
    material: "Silk Matte or High-Gloss Vinyl",
    image: "/stickers/2.jpg",
    badge: "Brand Essential",
    features: ["Full CMYK color fidelity", "Kiss-cut sheet options", "Non-residue removal"],
  },
  {
    id: "product-labels",
    name: "Product Labels",
    tagline: "High-definition labels for jars, bottles & pouches",
    description: "Professional product packaging labels printed with oil-resistant coatings and food-grade safe adhesives.",
    material: "Textured Kraft & BOPP Film",
    image: "/stickers/3.jpg",
    badge: "Retail Packaging",
    features: ["Moisture & oil resistant", "Freezer-grade adhesives", "Eco-friendly kraft options"],
  },
  {
    id: "sticker-rolls",
    name: "Sticker Rolls",
    tagline: "High-volume automated or manual dispenser rolls",
    description: "Cost-effective continuous rolls engineered for high-speed labeling machines or rapid hand application.",
    material: "Standard & Removable BOPP",
    image: "/stickers/5.jpg",
    badge: "Bulk Value",
    features: ["Machine-dispenser compatible", "Custom core sizes (25/76mm)", "Up to 50,000+ per roll"],
  },
];

export default function StickerTypes() {
  return (
    <section className="bg-[#FAF8F3] py-20 md:py-28 border-b border-[#DED8CE]" id="sticker-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#B8734E]/60 sm:w-16" />
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#B8734E]">
              Custom Sticker Printing
            </span>
            <span className="h-px w-12 bg-[#B8734E]/60 sm:w-16" />
          </div>

          <h2 className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl font-light text-[#14243A] tracking-tight leading-tight">
            Stickers That Make Your Brand <span className="font-normal text-[#B8734E]">Stick.</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#626B75] leading-relaxed">
            From vibrant holographic retail stickers to weatherproof industrial vinyl labels, we produce high-impact stickers with razor-sharp die-cutting and durable finishes.
          </p>
        </div>

        {/* Large Product Photography Cards Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stickerItems.map((item) => (
            <Link
              key={item.id}
              href={`/products?category=stickers-labels&type=${item.id}`}
              className="group flex flex-col rounded-2xl border border-[#DED8CE] bg-[#FFFFFF] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B8734E] hover:shadow-[0_24px_48px_-20px_rgba(20,36,58,0.18)]"
            >
              {/* Product Photography Container */}
              <div className="relative aspect-4/3 w-full overflow-hidden bg-[#EEEAE2]">
                <Image
                  src={item.image}
                  alt={`Glosprint ${item.name} printing in Dubai`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14243A]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F3]/95 backdrop-blur-xs text-[11px] font-bold text-[#14243A] border border-[#DED8CE] shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B8734E]" />
                    {item.badge}
                  </span>
                </div>

                {/* Substrate Tag */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-[#14243A]/85 backdrop-blur-xs px-2.5 py-1 rounded-xs border border-white/20">
                    {item.material}
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-[#C98A63]">
                    <span>Configure</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between bg-[#FFFFFF]">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#14243A] transition-colors group-hover:text-[#B8734E]">
                      {item.name}
                    </h3>
                  </div>

                  <p className="text-xs font-semibold text-[#B8734E] uppercase tracking-wider mb-2.5">
                    {item.tagline}
                  </p>

                  <p className="text-sm text-[#626B75] leading-relaxed font-light mb-5">
                    {item.description}
                  </p>
                </div>

                {/* Feature Checklist */}
                <div className="pt-4 border-t border-[#DED8CE]/60 space-y-1.5">
                  {item.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#626B75]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B8734E] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Card Action Link */}
                <div className="mt-6 pt-4 border-t border-[#DED8CE]/60 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#14243A] group-hover:text-[#B8734E] transition-colors">
                  <span>Explore Options & Pricing</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-[#B8734E]" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Sticker Printing Capabilities Strip */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#EEEAE2] border border-[#DED8CE] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-serif text-lg sm:text-xl font-medium text-[#14243A]">
              Need Custom Die-Cut Shapes or Foil Accents on Stickers?
            </h4>
            <p className="text-xs sm:text-sm text-[#626B75]">
              Upload any vector logo or graphic. We provide free instant digital cut-line proofing within 2 hours.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/request-a-quote?category=stickers"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#14243A] hover:bg-[#B8734E] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
            >
              <span>Instant Sticker Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
