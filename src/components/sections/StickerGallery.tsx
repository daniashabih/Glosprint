"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ZoomIn, ArrowRight, X, CheckCircle2 } from "lucide-react";

export interface GalleryItem {
  id: string;
  title: string;
  category: "Mountain & Outdoor" | "Colorful Illustrated" | "Business Logo" | "Round Product Labels" | "Holographic" | "Packaging" | "Promotional";
  image: string;
  tags: string[];
  description: string;
  specs: {
    material: string;
    finish: string;
    idealFor: string;
  };
}

export const showcaseItems: GalleryItem[] = [
  {
    id: "mountain-outdoor",
    title: "Mountain Sunrise & Trail Decals",
    category: "Mountain & Outdoor",
    image: "/stickers/hero-stickers.jpg",
    tags: ["Outdoor Vinyl", "Waterproof", "Roll & Die-Cut"],
    description: "All-weather circular roll labels and astronaut/coffee die-cut stickers photographed with roll and peel action.",
    specs: {
      material: "Heavy-Duty Synthetic Vinyl",
      finish: "Protective UV Gloss Overlaminate",
      idealFor: "Outdoor gear, water bottles, coolers & vehicles",
    },
  },
  {
    id: "colorful-illustrated",
    title: "Whimsical Illustrated Die-Cut Stickers",
    category: "Colorful Illustrated",
    image: "/stickers/1.jpg",
    tags: ["Vibrant Inks", "Die-Cut Silhouettes", "Easy Peel"],
    description: "Richly saturated illustrated stickers featuring characters, animals, emojis, and sweet delicacies with razor-sharp contour borders.",
    specs: {
      material: "Premium Coated White Vinyl",
      finish: "Velvet Soft-Touch or High Gloss",
      idealFor: "Merchandise, youth brands, artists & cafes",
    },
  },
  {
    id: "business-logo",
    title: "Corporate Identity & Brand Decal Sheets",
    category: "Business Logo",
    image: "/stickers/2.jpg",
    tags: ["Pantone Accuracy", "Multi-Logo Sheet", "Matte Finish"],
    description: "Precision kiss-cut sticker sheets displaying sharp company emblems, startup logos, and hospitality icons on a clean white backing.",
    specs: {
      material: "Matte Removable / Permanent Vinyl",
      finish: "Anti-Glare Velvet Matte",
      idealFor: "Company onboarding, conferences, event swag & laptops",
    },
  },
  {
    id: "round-product-labels",
    title: "Custom Logo Rolls & Bottle Badges",
    category: "Round Product Labels",
    image: "/stickers/5.jpg",
    tags: ["Continuous Roll", "Auto-Applicator", "Gloss UV"],
    description: "Clean circular labels delivered on standardized cardboard roll cores for smooth manual dispensing or automated factory application.",
    specs: {
      material: "Waterproof White BOPP Film",
      finish: "High-Gloss Machine UV Varnish",
      idealFor: "Beverage bottles, cosmetic jars & takeout cups",
    },
  },
  {
    id: "holographic-wolf",
    title: "Prismatic Rainbow Holographic Decals",
    category: "Holographic",
    image: "/stickers/8.jpg",
    tags: ["Holographic Film", "Prism Refraction", "Collectible"],
    description: "Die-cut wolf emblem displaying full-spectrum rainbow color shifts and metallic reflection when illuminated from different angles.",
    specs: {
      material: "Metalized Rainbow Holographic Vinyl",
      finish: "High-Gloss Protective UV Shield",
      idealFor: "Limited editions, streetwear brands & premium merch",
    },
  },
  {
    id: "holographic-sheet",
    title: "DeMarini Multi-Decal Holographic Sheets",
    category: "Holographic",
    image: "/stickers/4.jpg",
    tags: ["Iridescent Shimmer", "Die-Cut Sheet", "High-Tack"],
    description: "Multi-sticker branded kiss-cut sheets with brilliant metallic foil sheen and high-adhesion backing for sports and action lifestyle goods.",
    specs: {
      material: "Heavy-Gauge Holographic Polyester",
      finish: "Scratch-Resistant Crystal Clear Coat",
      idealFor: "Skateboards, sports gear, tech & retail packaging",
    },
  },
  {
    id: "packaging-kraft",
    title: "Brandly Product Packaging & Box Seals",
    category: "Packaging",
    image: "/stickers/3.jpg",
    tags: ["Waterproof BOPP", "Box Seals", "Pouches & Jars"],
    description: "Cohesive dark green circular logo stickers photographed in a real-world setting on kraft shipping boxes, stand-up coffee pouches, and roll cores.",
    specs: {
      material: "Semi-Gloss Greaseproof BOPP",
      finish: "Smooth Matte UV Seal",
      idealFor: "E-commerce shipping, gourmet food jars & organic skincare",
    },
  },
  {
    id: "promotional-flasks",
    title: "Hydro Flask & Tech Promotional Vinyl",
    category: "Promotional",
    image: "/stickers/6.jpg",
    tags: ["Weatherproof", "Laptop Swag", "UV Shielded"],
    description: "Realistic product photography demonstrating sticker resilience on outdoor drinkware, anodized laptop covers, and mailer cartons.",
    specs: {
      material: "3M Cast Commercial Vinyl",
      finish: "Water & Weatherproof Heavy Lamination",
      idealFor: "Drinkware, laptops, travel accessories & giveaways",
    },
  },
  {
    id: "promotional-boutique",
    title: "Boutique Cafe & Merch Die-Cut Stacks",
    category: "Promotional",
    image: "/stickers/7.jpg",
    tags: ["Die-Cut Stacks", "Retail Merchandise", "Custom Shapes"],
    description: "Neatly stacked die-cut stickers shaped as iced boba cups, vintage tandem bicycles, koi fish, and playful rainbow banners ready for retail counters.",
    specs: {
      material: "Premium Coated White Vinyl",
      finish: "Silky Matte Lamination",
      idealFor: "Point of sale retail counters, pop-ups & gift bags",
    },
  },
];

type FilterCategory = "All" | "Mountain & Outdoor" | "Colorful Illustrated" | "Business Logo" | "Round Product Labels" | "Holographic" | "Packaging" | "Promotional";

const categories: FilterCategory[] = [
  "All",
  "Mountain & Outdoor",
  "Colorful Illustrated",
  "Business Logo",
  "Round Product Labels",
  "Holographic",
  "Packaging",
  "Promotional",
];

export default function StickerGallery() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? showcaseItems
      : showcaseItems.filter((item) => item.category === activeCategory);

  return (
    <section className="py-20 md:py-28 bg-[#FAF8F3] border-b border-[#DED8CE]" id="sticker-gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEEAE2] border border-[#B8734E]/30 text-xs font-semibold uppercase tracking-[0.25em] text-[#B8734E]">
            <Sparkles className="w-3.5 h-3.5 text-[#B8734E]" />
            <span>Printed In Dubai</span>
          </div>

          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#14243A] leading-tight">
            Sticker Showcase Gallery
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#626B75] font-light leading-relaxed">
            Browse authentic photography from our recent sticker and label production runs. Realistic textures, crisp contours, and master finishes.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#14243A] text-white shadow-md"
                    : "bg-white text-[#626B75] border border-[#DED8CE] hover:bg-[#EEEAE2] hover:text-[#14243A]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group cursor-pointer bg-white border border-[#DED8CE] rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#B8734E] hover:shadow-2xl flex flex-col justify-between"
            >
              {/* Image Container with Zoom Trigger */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEEAE2]">
                <Image
                  src={item.image}
                  alt={`${item.title} - Custom sticker printing Glosprint`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-106"
                />
                <div className="absolute inset-0 bg-[#14243A]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 text-xs font-bold uppercase tracking-wider text-[#14243A] shadow-lg">
                    <ZoomIn className="w-3.5 h-3.5 text-[#B8734E]" />
                    <span>View Details</span>
                  </span>
                </div>

                <div className="absolute top-3.5 left-3.5">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[11px] font-semibold text-[#14243A] border border-[#DED8CE] shadow-xs">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Caption */}
              <div className="p-6 space-y-3">
                <h3 className="font-serif text-xl font-medium text-[#14243A] group-hover:text-[#B8734E] transition-colors leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#626B75] leading-relaxed font-light line-clamp-2">
                  {item.description}
                </p>

                <div className="pt-2 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#EEEAE2] text-[#626B75]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal / Lightbox for Item Preview */}
        {selectedItem && (
          <div
            className="fixed inset-0 z-50 bg-[#14243A]/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedItem(null)}
          >
            <div
              className="relative max-w-3xl w-full bg-white rounded-3xl overflow-hidden border border-[#DED8CE] shadow-2xl flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 border border-[#DED8CE] text-[#14243A] hover:bg-[#14243A] hover:text-white transition-colors flex items-center justify-center cursor-pointer shadow-md"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Image */}
              <div className="relative aspect-square md:aspect-auto md:w-1/2 min-h-[300px] bg-[#EEEAE2]">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Modal Content */}
              <div className="p-6 sm:p-8 md:w-1/2 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="inline-block px-3 py-1 rounded-full bg-[#EEEAE2] text-xs font-semibold uppercase tracking-wider text-[#B8734E]">
                    {selectedItem.category}
                  </div>

                  <h3 className="font-serif text-2xl font-light text-[#14243A]">
                    {selectedItem.title}
                  </h3>

                  <p className="text-sm text-[#626B75] leading-relaxed font-light">
                    {selectedItem.description}
                  </p>

                  <div className="pt-2 border-t border-[#DED8CE] space-y-2 text-xs">
                    <div className="flex justify-between py-1 border-b border-[#DED8CE]/60">
                      <span className="text-[#626B75]">Substrate:</span>
                      <strong className="text-[#14243A]">{selectedItem.specs.material}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#DED8CE]/60">
                      <span className="text-[#626B75]">Overlaminate:</span>
                      <strong className="text-[#14243A]">{selectedItem.specs.finish}</strong>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-[#626B75]">Recommended:</span>
                      <strong className="text-[#14243A] text-right">{selectedItem.specs.idealFor}</strong>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <Link
                    href={`/request-a-quote?service=${encodeURIComponent(selectedItem.title)}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#14243A] hover:bg-[#B8734E] text-white text-xs font-bold uppercase tracking-wider rounded-full transition-colors w-full"
                    onClick={() => setSelectedItem(null)}
                  >
                    <span>Request Custom Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}