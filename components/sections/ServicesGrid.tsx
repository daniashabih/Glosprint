import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PrintingServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
  badge: string;
  specs: string;
}

const printingServices: PrintingServiceItem[] = [
  {
    id: "business-cards",
    title: "Business Cards",
    description: "Executive and luxury business cards on 350-700 GSM boards with hot foil stamping, deep letterpress debossing, and edge gilding.",
    image: "/images/services/business-cards.jpg",
    href: "/services/business-card-printing",
    badge: "Corporate Flagship",
    specs: "350-700 GSM • Foil Stamping • Spot UV",
  },
  {
    id: "custom-stickers",
    title: "Custom Stickers",
    description: "Waterproof vinyl die-cut stickers, holographic foils, and high-speed sticker rolls tailored for retail packaging, brands, and events.",
    image: "/images/services/custom-stickers.jpg",
    href: "/services/sticker-label-printing",
    badge: "Brand Essential",
    specs: "Cast Vinyl • Waterproof • Holographic",
  },
  {
    id: "flyers-brochures",
    title: "Flyers and Brochures",
    description: "High-impact bi-fold, tri-fold, and multi-page corporate marketing collateral printed with razor-sharp 2400 DPI color fidelity.",
    image: "/images/services/flyers-brochures.jpg",
    href: "/services/brochure-printing",
    badge: "Marketing Collateral",
    specs: "150-350 GSM Silk • Gloss/Matte Varnish",
  },
  {
    id: "product-packaging",
    title: "Product Packaging",
    description: "Custom rigid set-up gift boxes, magnetic closure cases, folding cartons, and precision-profiled EVA foam fitment inserts.",
    image: "/images/services/product-packaging.jpg",
    href: "/services/packaging-printing",
    badge: "Luxury Retail",
    specs: "Rigid Boxboard • Magnetic Closure • Velvet",
  },
  {
    id: "labels-tags",
    title: "Labels and Tags",
    description: "Bespoke clothing swing tags with metallic eyelets, jar labels, tamper-evident seals, and textured kraft packaging stickers.",
    image: "/images/services/labels-tags.jpg",
    href: "/products?category=stickers-labels",
    badge: "Retail & Apparel",
    specs: "Cotton Cardstock • Brass Eyelets • Kraft",
  },
  {
    id: "posters-banners",
    title: "Posters and Banners",
    description: "Large format architectural prints, tension fabric backdrops, aluminum roll-ups, and waterproof outdoor exhibition banners.",
    image: "/images/services/posters-banners.jpg",
    href: "/services/large-format-printing",
    badge: "Event & Display",
    specs: "Roll-Up Displays • Vinyl Banners • Backdrops",
  },
  {
    id: "corporate-stationery",
    title: "Corporate Stationery",
    description: "Coordinated corporate identity suites: watermarked letterheads, foiled presentation folders, envelopes, and leatherette folios.",
    image: "/images/services/corporate-stationery.jpg",
    href: "/services/corporate-stationery",
    badge: "Identity Suites",
    specs: "Watermarked Cotton • Foil Folders • Envelopes",
  },
  {
    id: "custom-printing",
    title: "Custom Printing",
    description: "Bespoke commercial printing projects powered by Heidelberg offset presses and Swiss digital flatbed cutters for unique specifications.",
    image: "/images/services/custom-printing.jpg",
    href: "/services/offset-printing",
    badge: "German Press",
    specs: "Heidelberg Press • Custom Die-Cuts • Spot UV",
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-[#050505] py-14 sm:py-20 md:py-28 border-b border-[#27272A]" id="services-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2.5 sm:gap-3">
            <span className="h-px w-10 sm:w-16 bg-[#D4AF37]/60" />
            <span className="text-[10px] xs:text-[11px] font-bold uppercase tracking-[0.24em] sm:tracking-[0.28em] text-[#D4AF37]">
              Our Printing Services
            </span>
            <span className="h-px w-10 sm:w-16 bg-[#D4AF37]/60" />
          </div>

          <h2 className="mt-3 sm:mt-4 font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
            Commercial &amp; Luxury <span className="font-normal text-[#D4AF37]">Printing Services in Dubai.</span>
          </h2>

          <p className="mt-3 sm:mt-4 text-xs xs:text-sm sm:text-base text-[#A1A1AA] leading-relaxed font-light">
            Every service is engineered with German press precision, premium paper stocks, and master artisan finishing to elevate your brand presence in Dubai and beyond.
          </p>
        </div>

        {/* 8-Card Image-Based Services Grid */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 xl:gap-8">
          {printingServices.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col rounded-2xl border border-[#27272A] bg-[#141416] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D4AF37] hover:shadow-[0_20px_40px_-18px_rgba(0,0,0,0.2)]"
            >
              {/* Product Photography Container */}
              <div className="relative aspect-4/3 w-full overflow-hidden bg-[#0D0D10]">
                <Image
                  src={service.image}
                  alt={`GLOSPRINT ${service.title} printing services in Dubai — ${service.specs}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Badge */}
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#050505]/95 backdrop-blur-xs text-[10px] font-bold text-white border border-[#27272A] shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                    {service.badge}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between bg-[#141416]">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-medium text-white transition-colors group-hover:text-[#D4AF37]">
                    {service.title}
                  </h3>

                  <p className="mt-1 text-[11px] font-semibold text-[#D4AF37] uppercase tracking-wider">
                    {service.specs}
                  </p>

                  <p className="mt-3 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed font-light line-clamp-3">
                    {service.description}
                  </p>
                </div>

                {/* Explore Service Action Link */}
                <div className="mt-5 pt-3.5 border-t border-[#27272A]/60">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#D4AF37] transition-colors"
                  >
                    <span>Explore {service.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 text-[#D4AF37]" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-10 sm:mt-14 text-center">
          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] gap-2 px-8 py-3.5 sm:py-4 bg-[#18181B] hover:bg-[#D4AF37] text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300 shadow-md hover:shadow-lg text-center"
          >
            <span>View All 15 Printing Services</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>

      </div>
    </section>
  );
}
