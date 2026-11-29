import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface FeaturedProductItem {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  href: string;
  badge: string;
  startingPrice: string;
}

const featuredProductsList: FeaturedProductItem[] = [
  {
    id: "custom-sticker-sheets",
    name: "Custom Sticker Sheets",
    category: "Sticker Printing",
    description: "Multiple kiss-cut designs on durable vinyl sheets, ideal for product branding, retail sets, and promotional giveaways.",
    image: "/stickers/2.jpg",
    href: "/products?category=stickers-labels",
    badge: "Bestseller",
    startingPrice: "From 100 Sheets",
  },
  {
    id: "die-cut-sticker-packs",
    name: "Die-Cut Sticker Packs",
    category: "Sticker Printing",
    description: "Individually cut contour vinyl stickers packaged in branded retail packs with optional custom backing cards.",
    image: "/stickers/7.jpg",
    href: "/products/die-cut-stickers",
    badge: "Trending",
    startingPrice: "From 250 Units",
  },
  {
    id: "business-card-sets",
    name: "Executive Business Card Sets",
    category: "Business Stationery",
    description: "Substantial 450-600 GSM cards engineered for corporate leadership teams, complete with protective presentation boxes.",
    image: "/images/cards/textured-cotton.jpg",
    href: "/products/standard-business-cards",
    badge: "Corporate Choice",
    startingPrice: "From 100 Cards",
  },
  {
    id: "luxury-foil-business-cards",
    name: "Luxury Foil Business Cards",
    category: "Artisan Finishing",
    description: "German hot foil stamping in Champagne Gold, Copper, or Rose Gold over heavyweight color-core cardstock.",
    image: "/images/cards/foil-stamped.jpg",
    href: "/products/luxury-foil-business-cards",
    badge: "Prestige Finish",
    startingPrice: "From 100 Cards",
  },
  {
    id: "product-packaging-labels",
    name: "Product Packaging Labels",
    category: "Packaging & Labels",
    description: "Moisture-resistant kraft, matte, and glossy adhesive labels designed for cosmetics, food jars, and luxury retail pouches.",
    image: "/stickers/3.jpg",
    href: "/products?category=stickers-labels",
    badge: "Retail Essential",
    startingPrice: "From 500 Labels",
  },
  {
    id: "branded-stationery",
    name: "Branded Stationery Suites",
    category: "Corporate Identity",
    description: "Matching corporate letterheads, foiled presentation folders, executive notepads, and foil-lined luxury envelopes.",
    image: "/images/services/corporate-stationery.jpg",
    href: "/services/corporate-stationery",
    badge: "Complete Suite",
    startingPrice: "Custom Bundles",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-[#0D0D10] py-14 sm:py-20 md:py-28 border-b border-[#27272A]" id="featured-products">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2.5 sm:gap-3">
            <span className="h-px w-10 sm:w-16 bg-[#D4AF37]/60" />
            <span className="text-[10px] xs:text-[11px] font-bold uppercase tracking-[0.24em] sm:tracking-[0.28em] text-[#D4AF37]">
              Flagship Print Collection
            </span>
            <span className="h-px w-10 sm:w-16 bg-[#D4AF37]/60" />
          </div>

          <h2 className="mt-3 sm:mt-4 font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            Featured Commercial <span className="font-normal text-[#D4AF37]">Printing Products in Dubai.</span>
          </h2>

          <p className="mt-3 sm:mt-4 text-xs xs:text-sm sm:text-base text-[#A1A1AA] leading-relaxed font-light">
            A curated showcase of our most requested corporate cards, custom sticker formats, retail labels, and branded identity collateral.
          </p>
        </div>

        {/* 6-Item Modern Product Showcase Grid */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredProductsList.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col rounded-2xl border border-[#27272A] bg-[#141416] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D4AF37] hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.2)]"
            >
              {/* Product Photograph */}
              <div className="relative aspect-4/3 w-full overflow-hidden bg-[#050505]">
                <Image
                  src={product.image}
                  alt={`GLOSPRINT ${product.name} — custom ${product.category} in Dubai`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                
                {/* Product Badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#050505]/95 backdrop-blur-xs text-[11px] font-bold text-white border border-[#27272A] shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                    {product.badge}
                  </span>
                </div>

                {/* Starting Price Tag */}
                <div className="absolute bottom-4 right-4 bg-black/90 text-white text-[11px] font-medium px-3 py-1 rounded-full backdrop-blur-xs border border-white/20">
                  {product.startingPrice}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5 sm:p-6 lg:p-7 flex flex-col flex-1 justify-between bg-[#141416]">
                <div>
                  <span className="text-[10px] xs:text-[11px] font-bold text-[#D4AF37] uppercase tracking-wider block mb-1">
                    {product.category}
                  </span>

                  <h3 className="font-serif text-lg sm:text-xl lg:text-2xl font-medium text-white transition-colors group-hover:text-[#D4AF37]">
                    {product.name}
                  </h3>

                  <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed font-light">
                    {product.description}
                  </p>
                </div>

                {/* Card Action */}
                <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-[#27272A]/60 flex flex-wrap items-center justify-between gap-2">
                  <Link
                    href={product.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#D4AF37] transition-colors"
                  >
                    <span>Configure {product.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 text-[#D4AF37] shrink-0" />
                  </Link>

                  <Link
                    href={`/request-a-quote?product=${encodeURIComponent(product.name)}`}
                    className="text-xs font-semibold text-[#D4AF37] hover:text-white transition-colors underline py-1"
                  >
                    Quick Quote
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Products CTA */}
        <div className="mt-10 sm:mt-14 text-center">
          <Link
            href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] gap-2 px-8 py-3.5 sm:py-4 bg-[#18181B] hover:bg-[#D4AF37] text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300 shadow-md hover:shadow-lg text-center"
          >
            <span>Explore Complete 66-Product Catalog</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>

      </div>
    </section>
  );
}
