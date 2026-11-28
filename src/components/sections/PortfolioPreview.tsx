import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, ExternalLink } from "lucide-react";

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  finishing: string;
}

const portfolioProjects: PortfolioItem[] = [
  {
    id: "colorful-sticker-collections",
    title: "Colorful Sticker Collections",
    category: "Custom Stickers",
    image: "/images/attachments/3475144600bdcca2fa6e548ef2b8a74d1ccf681b0853b4bf8e77f33fc3697c68.webp",
    description: "Vibrant custom die-cut vinyl stickers with scratch-resistant protective lamination for lifestyle and retail brands.",
    finishing: "Precision Contour Cut • Waterproof Vinyl",
  },
  {
    id: "business-card-mockups",
    title: "Luxury Business Card Suites",
    category: "Business Cards",
    image: "/images/cards/foil-stamped.jpg",
    description: "Prestige identity cards with German champagne gold hot foil stamping and deep blind debossing on heavy color-core paper.",
    finishing: "Champagne Gold Foil • 500 GSM Board",
  },
  {
    id: "luxury-packaging",
    title: "Bespoke Rigid Gift Packaging",
    category: "Packaging & Boxes",
    image: "/images/services/product-packaging.jpg",
    description: "Custom set-up gift box with concealed magnetic closure, embossed copper emblem, and laser-cut velvet fitment tray.",
    finishing: "Embossed Copper Foil • Magnetic Closure",
  },
  {
    id: "product-labels",
    title: "Artisan Garment & Product Labels",
    category: "Labels & Tags",
    image: "/images/services/labels-tags.jpg",
    description: "Thick unbleached cotton swing tags with blind debossed typography and solid copper-brass eyelets for fashion boutiques.",
    finishing: "Blind Letterpress Deboss • Brass Eyelets",
  },
  {
    id: "corporate-stationery",
    title: "Executive Corporate Stationery",
    category: "Corporate Identity",
    image: "/images/services/corporate-stationery.jpg",
    description: "Complete boardroom stationery suite: watermarked cotton letterheads, foiled folders, and metallic-lined envelopes.",
    finishing: "Watermarked Cotton • Foil Interior Lining",
  },
  {
    id: "promotional-printing",
    title: "Architectural & Promotional Collateral",
    category: "Commercial Print",
    image: "/images/services/flyers-brochures.jpg",
    description: "Luxury real estate marketing tri-folds and sales brochures printed with multi-color offset fidelity on silk artboard.",
    finishing: "2400 DPI Offset • Silk Velvet Lamination",
  },
];

export default function PortfolioPreview() {
  return (
    <section className="bg-[#EEEAE2] py-20 md:py-28 border-b border-[#DED8CE]" id="portfolio-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-12 bg-[#B8734E]/60 sm:w-16" />
              <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#B8734E]">
                Portfolio / Our Recent Work
              </span>
            </div>

            <h2 className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl font-light text-[#14243A] tracking-tight leading-tight">
              Where Craftsmanship <span className="font-normal text-[#B8734E]">Meets Vision.</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#626B75] max-w-2xl leading-relaxed">
              Explore real-world projects crafted in our Dubai facility — from colorful custom stickers and foiled business cards to luxury packaging.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FFFFFF] hover:bg-[#14243A] text-[#14243A] hover:text-white border border-[#DED8CE] hover:border-[#14243A] text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300 shrink-0 shadow-2xs"
          >
            <span>View Full Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 6-Card Portfolio Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioProjects.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col rounded-2xl border border-[#DED8CE] bg-[#FFFFFF] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B8734E] hover:shadow-[0_24px_48px_-20px_rgba(20,36,58,0.22)]"
            >
              {/* Image Container */}
              <div className="relative aspect-4/3 w-full overflow-hidden bg-[#FAF8F3]">
                <Image
                  src={project.image}
                  alt={`GLOSPRINT Recent Work: ${project.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14243A]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Category Pill */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F3]/95 backdrop-blur-xs text-[11px] font-bold text-[#14243A] border border-[#DED8CE] shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B8734E]" />
                    {project.category}
                  </span>
                </div>

                {/* Hover Reveal Spec */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-[#14243A]/90 backdrop-blur-xs px-2.5 py-1 rounded-xs border border-white/20 text-[11px]">
                    {project.finishing}
                  </span>
                  <ExternalLink className="w-4 h-4 text-[#C98A63]" />
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between bg-[#FFFFFF]">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#14243A] transition-colors group-hover:text-[#B8734E]">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-[11px] font-semibold text-[#B8734E] uppercase tracking-wider">
                    {project.finishing}
                  </p>

                  <p className="mt-3 text-sm text-[#626B75] leading-relaxed font-light">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DED8CE]/60 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#14243A] group-hover:text-[#B8734E] transition-colors">
                  <span>Explore Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 text-[#B8734E]" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
