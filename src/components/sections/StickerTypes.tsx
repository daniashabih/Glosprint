import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export interface StickerCategoryItem {
  id: string;
  title: string;
  shortDescription: string;
  image: string;
  href: string;
  badge: string;
  features: string[];
}

export const stickerCategories: StickerCategoryItem[] = [
  {
    id: "die-cut",
    title: "Custom Die-Cut Stickers",
    shortDescription:
      "Precision optical contour-cut stickers shaped precisely to the unique silhouette of your logo, graphic, or custom illustration with clean, easy-peel backing.",
    image: "/stickers/7.jpg",
    href: "/services/sticker-printing#die-cut",
    badge: "Most Popular",
    features: ["Any custom shape", "Individually cut", "Easy peel edge"],
  },
  {
    id: "waterproof-vinyl",
    title: "Waterproof Vinyl Stickers",
    shortDescription:
      "Heavy-duty weatherproof vinyl engineered for tumblers, laptops, outdoor equipment, and vehicles. Built to resist UAE desert heat, rain, and UV fading.",
    image: "/stickers/6.jpg",
    href: "/services/sticker-printing#waterproof-vinyl",
    badge: "All-Weather",
    features: ["UV & heat resistant", "Dishwasher safe", "No residue peel"],
  },
  {
    id: "logo-stickers",
    title: "Custom Logo Stickers",
    shortDescription:
      "Sharp, high-impact brand emblem stickers perfect for corporate swag, client gift boxes, retail shopping bags, packaging seals, and event marketing.",
    image: "/stickers/2.jpg",
    href: "/services/sticker-printing#logo-stickers",
    badge: "Brand Identity",
    features: ["Exact Pantone matching", "Matte or gloss", "Multi-pack sheets"],
  },
  {
    id: "packaging-labels",
    title: "Product Packaging Labels",
    shortDescription:
      "Premium bottle, jar, box, and pouch labels crafted for cosmetics, gourmet food, candles, and luxury retail packaging with oil and condensation resistance.",
    image: "/stickers/3.jpg",
    href: "/services/sticker-printing#packaging-labels",
    badge: "Retail Grade",
    features: ["Oil & moisture proof", "Textured or clear", "Roll & sheet options"],
  },
  {
    id: "holographic",
    title: "Holographic Stickers",
    shortDescription:
      "Prismatic rainbow holographic vinyl that shimmers dynamically under changing light. Creates a luxury, futuristic collectible finish for modern brands.",
    image: "/stickers/8.jpg",
    href: "/services/sticker-printing#holographic",
    badge: "Eye-Catching",
    features: ["Iridescent rainbow effect", "High-tack vinyl", "Metallic sheen"],
  },
  {
    id: "rolls-and-sheets",
    title: "Sticker Rolls and Sheets",
    shortDescription:
      "High-efficiency continuous roll labels for automated machine or fast hand application, plus versatile kiss-cut sheets holding multiple sticker designs.",
    image: "/stickers/5.jpg",
    href: "/services/sticker-printing#rolls-and-sheets",
    badge: "Bulk Value",
    features: ["Machine compatible", "Multiple core sizes", "Cost-effective runs"],
  },
];

export default function StickerTypes() {
  return (
    <section className="bg-[#FAF8F3] py-20 md:py-28 border-b border-[#DED8CE]" id="sticker-categories">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEEAE2] border border-[#B8734E]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#B8734E]">
            <Sparkles className="w-3.5 h-3.5 text-[#B8734E]" />
            <span>Sticker Printing Categories</span>
          </div>

          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#14243A] leading-tight">
            Explore Our Premium <br />
            <span className="font-normal text-[#B8734E]">Sticker Printing Collections</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#626B75] font-light leading-relaxed">
            Engineered with Swiss digital flatbed cutters and UV-cured ink technology, our stickers deliver flawless sharpness, durability, and tactile prestige.
          </p>
        </div>

        {/* 6 Premium Service Cards Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stickerCategories.map((card) => (
            <div
              key={card.id}
              className="group flex flex-col bg-white border border-[#DED8CE] rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#B8734E] hover:shadow-2xl"
            >
              {/* Product Photograph Container */}
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#EEEAE2]">
                <Image
                  src={card.image}
                  alt={`${card.title} - Glosprint Dubai Sticker Printing`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14243A]/60 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />

                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[11px] font-semibold uppercase tracking-wider text-[#14243A] border border-[#DED8CE] shadow-xs">
                    {card.badge}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <h3 className="font-serif text-2xl font-medium text-[#14243A] group-hover:text-[#B8734E] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-sm text-[#626B75] leading-relaxed font-light">
                    {card.shortDescription}
                  </p>
                </div>

                {/* Micro Features */}
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {card.features.map((feat) => (
                    <span
                      key={feat}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-[#EEEAE2] text-[#626B75] font-medium"
                    >
                      {feat}
                    </span>
                  ))}
                </div>

                {/* Explore Service Link */}
                <div className="pt-4 border-t border-[#DED8CE] flex items-center justify-between">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14243A] group-hover:text-[#B8734E] transition-colors"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href={`/request-a-quote?service=${encodeURIComponent(card.title)}`}
                    className="text-xs text-[#B8734E] hover:underline font-medium"
                  >
                    Get Quote
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}