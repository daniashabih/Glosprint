import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  Clock,
  Package,
  ArrowRight,
  MessageSquare,
  CheckCircle2,
  ShieldCheck,
  Scissors,
  Droplets,
  Layers,
  FileCheck,
  Zap,
} from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import FaqAccordion from "@/components/ui/FaqAccordion";
import CtaBanner from "@/components/sections/CtaBanner";
import StickerGallery from "@/components/sections/StickerGallery";
import StickerQuoteCalculator from "@/components/quote/StickerQuoteCalculator";
import { createWhatsAppChatUrl } from "@/lib/whatsapp";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Custom Sticker Printing Dubai | Die-Cut, Waterproof & Holographic Labels | GLOSPRINT",
  description:
    "Premier custom sticker printing in Dubai. Vibrant die-cut vinyl stickers, waterproof outdoor labels, iridescent holographic decals, and packaging roll labels. Fast UAE delivery.",
  canonicalPath: "/services/sticker-printing",
  keywords: [
    "Custom Sticker Printing Dubai",
    "Die-Cut Stickers Dubai",
    "Waterproof Vinyl Stickers UAE",
    "Holographic Stickers Dubai",
    "Product Packaging Labels",
    "Sticker Rolls Dubai",
    "Custom Logo Decals",
    "Same Day Sticker Printing Dubai",
  ],
  image: "/stickers/hero-stickers.jpg",
});

const detailedCategories = [
  {
    id: "die-cut",
    title: "1. Custom Die-Cut Stickers",
    headline: "Precision Contour Cutting Around Any Custom Silhouette",
    image: "/stickers/7.jpg",
    description:
      "Our die-cut stickers are cut through both the vinyl and backing paper with micron-level digital optical laser cutters, leaving no excess white border unless desired. Each sticker is delivered as an individual piece with an easy-peel backing split, making them effortless to apply and ideal for retail merchandise, promotional handouts, brand packaging inserts, and creative giveaways.",
    benefits: [
      "Cut to the exact shape of your artwork, logo, or illustrated character",
      "Supplied as individual easy-peel handouts with clean die-line borders",
      "Available with white border, clear contour, or full-bleed edge",
      "Thick premium vinyl backing prevents curling and creasing",
    ],
    specs: [
      { label: "Material", value: "100-micron Premium Cast White Vinyl" },
      { label: "Lamination", value: "High-Gloss UV or Velvet Soft-Touch Matte" },
      { label: "Cutting Method", value: "Swiss Digital Optical Laser Die-Cut" },
      { label: "Min Order", value: "50 Pieces" },
    ],
  },
  {
    id: "waterproof-vinyl",
    title: "2. Waterproof Vinyl Stickers",
    headline: "All-Weather Durability Tested for Dubai's Extreme Climate",
    image: "/stickers/6.jpg",
    description:
      "Crafted from industrial-grade synthetic vinyl laminated with heavy-duty UV-blocking film, our waterproof stickers are engineered for enduring outdoor exposure. Whether submerged in water, run through dishwashers, or exposed to intense UAE summer sun and beach humidity, these stickers resist fading, peeling, and scuffing on hydro flasks, coolers, skateboards, laptops, and vehicles.",
    benefits: [
      "100% waterproof, condensation-proof, and oil-resistant",
      "UV-inhibiting overlaminate prevents sunlight bleaching and color fade",
      "Dishwasher safe and pressure-wash resilient",
      "Strong permanent adhesive leaves zero residue when cleanly peeled",
    ],
    specs: [
      { label: "Substrate", value: "Heavy-Duty Polymeric Calendered Vinyl" },
      { label: "Temperature Rating", value: "-30°C to +90°C" },
      { label: "Outdoor Life", value: "3 to 5 Years UV & Weather Resistance" },
      { label: "Min Order", value: "50 Pieces" },
    ],
  },
  {
    id: "logo-stickers",
    title: "3. Custom Logo Stickers",
    headline: "Sharp Brand Identity Decals for Corporate Prestige",
    image: "/stickers/2.jpg",
    description:
      "Elevate your company identity with meticulously calibrated logo stickers. We print your corporate emblem, coffee shop monogram, or tech badge with 100% Pantone color fidelity. Available as single die-cuts or multiple kiss-cut logos organized on an elegant branded sheet, they are the preferred choice for conferences, client welcome kits, and luxury retail bags.",
    benefits: [
      "Spectrophotometer-calibrated Pantone color matching",
      "Organized as single handouts or multi-logo branded sheets",
      "Subtle velvet matte or radiant gloss finish options",
      "Enhances brand visibility on laptops, notebooks, and packaging",
    ],
    specs: [
      { label: "Print Engine", value: "Ultra-High-Definition 2400 DPI Digital Press" },
      { label: "Color Space", value: "CMYK + Spot Pantone Simulation" },
      { label: "Formats", value: "Individual Die-Cut or A4/A5 Kiss-Cut Sheet" },
      { label: "Min Order", value: "100 Pieces" },
    ],
  },
  {
    id: "packaging-labels",
    title: "4. Product Packaging Labels",
    headline: "Retail-Ready Labels for Jars, Bottles, Boxes & Pouches",
    image: "/stickers/3.jpg",
    description:
      "First impressions happen on the retail shelf. Our product packaging labels are formulated for gourmet food jars, organic skincare bottles, cosmetic jars, coffee bean pouches, and luxury corrugated shipping boxes. Engineered with food-grade low-migration inks and aggressive adhesives that grip glass, plastic, metal, and textured kraft paper.",
    benefits: [
      "Resistant to essential oils, moisture, vinegar, and refrigeration condensation",
      "White ink underprinting on clear or metallic substrates",
      "Available on continuous machine rolls or convenient flat sheets",
      "Tamper-evident perforated security options available",
    ],
    specs: [
      { label: "Substrates", value: "White BOPP, Clear Film, Kraft & Textured Estate Paper" },
      { label: "Adhesive Tiers", value: "Permanent, Removable, Deep-Freeze (-40°C)" },
      { label: "Compliance", value: "FDA / EC Food Packaging Contact Safe Inks" },
      { label: "Min Order", value: "250 Labels" },
    ],
  },
  {
    id: "holographic",
    title: "5. Holographic Stickers",
    headline: "Prismatic Rainbow Shimmer That Captivates at Every Angle",
    image: "/stickers/8.jpg",
    description:
      "Transform flat artwork into a multi-dimensional visual spectacle. Our holographic stickers feature a metalized film that refracts white light into a dazzling spectrum of rainbow colors. By strategically applying opaque white ink beneath select areas of your artwork, we can combine solid matte colors with gleaming holographic accents for high-end streetwear and collectible drops.",
    benefits: [
      "Dynamic iridescent rainbow color shift that moves with light",
      "Selective white ink underprint allows hybrid solid + holographic effects",
      "High perceived value for merchandise, bands, gaming, and creative brands",
      "Heavy-duty protective clear laminate shields against scratches",
    ],
    specs: [
      { label: "Substrate", value: "Diffraction Rainbow Holographic Vinyl" },
      { label: "Specialty Inks", value: "High-Opacity Digital White Ink Layer" },
      { label: "Cut Types", value: "Custom Die-Cut, Kiss-Cut Sheets, Roll Form" },
      { label: "Min Order", value: "50 Pieces" },
    ],
  },
  {
    id: "rolls-and-sheets",
    title: "6. Sticker Rolls and Sheets",
    headline: "High-Volume Production Efficiency for Fast Application",
    image: "/stickers/5.jpg",
    description:
      "When labeling hundreds or thousands of products, continuous roll labels provide unmatched speed and per-unit economy. Supplied on industry-standard cardboard cores (25mm, 40mm, or 76mm), our roll stickers feed smoothly into automated labeling machinery or manual benchtop dispensers. Alternatively, multi-design kiss-cut sheets allow multiple sticker shapes on one compact backing.",
    benefits: [
      "Compatible with high-speed automatic bottling and packaging lines",
      "Significant per-unit volume savings on runs from 500 to 500,000+ units",
      "Choice of rewind directions (top off, foot off, right off, left off)",
      "Multi-sticker kiss-cut sheets hold full collections on one page",
    ],
    specs: [
      { label: "Core Diameters", value: "25mm (1\"), 40mm (1.5\"), 76mm (3\")" },
      { label: "Winding Options", value: "External / Internal in all 8 Standard Orientations" },
      { label: "Capacity", value: "Up to 500,000 Labels Daily" },
      { label: "Min Order", value: "250 Labels on Roll" },
    ],
  },
];

const stickerFaqs = [
  {
    question: "What is the difference between die-cut and kiss-cut stickers?",
    answer:
      "A die-cut sticker is cut completely through both the vinyl sticker and its paper backing material, matching the exact shape of your artwork as an individual loose sticker. A kiss-cut sticker cuts only through the vinyl top layer while leaving the rectangular backing paper intact, creating an easy-peel border around the shape.",
  },
  {
    question: "Are Glosprint stickers truly waterproof and outdoor durable in Dubai?",
    answer:
      "Yes. We use premium outdoor-rated polymeric vinyl coated with high-barrier UV-protective laminates. Our stickers withstand direct Dubai sunlight, moisture, rainfall, dishwasher cycles, and car washes for 3 to 5 years without peeling or fading.",
  },
  {
    question: "Can I print stickers on continuous rolls for automatic labeling machines?",
    answer:
      "Absolutely. We manufacture roll labels on standard 25mm, 40mm, and 76mm cardboard cores with customizable outer roll diameters and exact unwind directions (1 through 8) configured for your automated bottling or pouch labeling equipment.",
  },
  {
    question: "How do you achieve opaque colors and holographic effects together?",
    answer:
      "We print with an extra digital opaque white ink layer. Where white ink is applied underneath your colors, the sticker appears solid and vibrant. Where white ink is omitted, the underlying holographic or metallic foil shines through with full rainbow brilliance.",
  },
  {
    question: "What file formats should I supply for custom die-cut sticker printing?",
    answer:
      "We accept vector files (AI, EPS, PDF, SVG) with a dedicated vector cutline stroke on a separate layer, or high-resolution raster files (PSD, PNG) at 300+ DPI. If your file does not have a cutline, our prepress design team will create one for you free of charge.",
  },
  {
    question: "What is the typical turnaround time for custom stickers in Dubai?",
    answer:
      "Standard orders are completed within 24 to 48 hours. We also offer same-day rush dispatch across Dubai, Abu Dhabi, and Sharjah for urgent exhibitions and event activations.",
  },
];

export default function StickerPrintingPage() {
  const whatsappUrl = createWhatsAppChatUrl(
    "Hello GLOSPRINT, I would like to inquire about Custom Sticker Printing services in Dubai."
  );

  return (
    <>
      {/* 1. Page Header & Hero Section */}
      <div className="bg-[#EEEAE2] border-b border-[#DED8CE] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Services", url: "/services" },
              { name: "Custom Sticker Printing", url: "/services/sticker-printing" },
            ]}
          />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Heading & Key Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-[#B8734E]/40 rounded-full text-xs font-semibold uppercase tracking-[0.2em] text-[#B8734E]">
                <Sparkles className="w-3.5 h-3.5 text-[#B8734E]" />
                <span>PREMIUM CUSTOM STICKER PRINTING</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-[#14243A] font-serif leading-[1.08]">
                Custom Stickers <br />
                <span className="font-normal text-[#B8734E]">That Stick.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#626B75] font-light leading-relaxed max-w-xl">
                Bring your ideas to life with premium-quality custom stickers. From vibrant die-cut designs to durable waterproof labels, we create stickers that make your brand unforgettable.
              </p>

              {/* Quick Specs Bar */}
              <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-[#626B75]">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#B8734E]" />
                  <span>
                    Turnaround: <strong className="text-[#14243A]">24 – 48 Hours in Dubai</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-[#B8734E]" />
                  <span>
                    Min Order: <strong className="text-[#14243A]">50 Pieces</strong>
                  </span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <Button
                  href="/request-a-quote?service=Custom%20Sticker%20Printing"
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  Request a Custom Quote
                </Button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#B8734E] bg-white hover:bg-[#FAF8F3] border border-[#DED8CE] rounded-full transition-all duration-300 shadow-xs"
                >
                  <MessageSquare className="w-4 h-4 text-[#B8734E]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Column: Hero Visual Product Photography */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-[#DED8CE] bg-white shadow-2xl">
                <Image
                  src="/stickers/hero-stickers.jpg"
                  alt="Custom die-cut stickers and roll labels featuring mountain sunrise decals, astronaut illustration, and hand peeling sticker"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14243A]/40 via-transparent to-transparent opacity-50" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Interactive Sticker Quote Calculator */}
      <section className="py-20 md:py-28 bg-[#FAF8F3] border-b border-[#DED8CE]" id="calculator">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#B8734E]">
              Instant Estimate Tool
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-light font-serif text-[#14243A]">
              Calculate Your Sticker Price
            </h2>
            <p className="mt-3 text-base text-[#626B75] font-light">
              Choose your sticker type, shape, material, and quantity to get an instant cost breakdown and direct WhatsApp quotation.
            </p>
          </div>

          <StickerQuoteCalculator />
        </div>
      </section>

      {/* 3. Detailed Breakdown of the 6 Sticker Categories */}
      <section className="py-20 md:py-28 bg-[#EEEAE2] border-b border-[#DED8CE]" id="categories">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#B8734E]">
              In-Depth Capabilities
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-light font-serif text-[#14243A]">
              Six Premium Sticker Categories
            </h2>
            <p className="mt-3 text-base text-[#626B75] font-light">
              Explore the technical features, material grades, and ideal use cases for our six custom sticker specialties.
            </p>
          </div>

          {/* Alternating Category Rows */}
          <div className="space-y-16">
            {detailedCategories.map((cat, idx) => {
              const isEven = idx % 2 === 1;
              return (
                <div
                  key={cat.id}
                  id={cat.id}
                  className="bg-white border border-[#DED8CE] rounded-3xl p-8 sm:p-12 shadow-xl scroll-mt-28"
                >
                  <div
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center ${
                      isEven ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Visual Photography */}
                    <div className={`lg:col-span-5 ${isEven ? "lg:order-2" : ""}`}>
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#DED8CE] bg-[#FAF8F3] shadow-md">
                        <Image
                          src={cat.image}
                          alt={`${cat.title} - Glosprint custom sticker printing`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className={`lg:col-span-7 space-y-6 ${isEven ? "lg:order-1" : ""}`}>
                      <div className="space-y-2">
                        <span className="text-xs uppercase tracking-wider font-semibold text-[#B8734E]">
                          {cat.title}
                        </span>
                        <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#14243A] leading-snug">
                          {cat.headline}
                        </h3>
                        <p className="text-sm text-[#626B75] font-light leading-relaxed">
                          {cat.description}
                        </p>
                      </div>

                      {/* Benefits */}
                      <div className="space-y-2.5">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#14243A]">
                          Key Advantages:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {cat.benefits.map((b, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-[#626B75]">
                              <CheckCircle2 className="w-4 h-4 text-[#B8734E] shrink-0 mt-0.5" />
                              <span>{b}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Technical Specs Strip */}
                      <div className="pt-4 border-t border-[#DED8CE] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                        {cat.specs.map((spec) => (
                          <div key={spec.label} className="space-y-0.5">
                            <span className="text-[#626B75] font-light block">{spec.label}</span>
                            <strong className="text-[#14243A] font-medium block">{spec.value}</strong>
                          </div>
                        ))}
                      </div>

                      {/* CTA */}
                      <div className="pt-2 flex items-center gap-4">
                        <Link
                          href={`/request-a-quote?service=${encodeURIComponent(cat.title)}`}
                          className="inline-flex items-center gap-2 px-6 py-3 bg-[#14243A] hover:bg-[#B8734E] text-white text-xs font-bold uppercase tracking-wider rounded-full transition-colors shadow-xs"
                        >
                          <span>Request Quote for {cat.title.split(". ")[1]}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Sticker Showcase Gallery */}
      <StickerGallery />

      {/* 5. Frequently Asked Questions */}
      <section className="py-20 md:py-28 bg-[#EEEAE2] border-b border-[#DED8CE]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B8734E]">
              Everything You Need to Know
            </span>
            <h2 className="mt-2 text-3xl font-light font-serif text-[#14243A]">
              Custom Sticker Printing FAQs
            </h2>
          </div>

          <FaqAccordion faqs={stickerFaqs} />
        </div>
      </section>

      {/* 6. Call to Action Banner */}
      <CtaBanner
        badgeText="Start Your Sticker Project"
        heading={
          <>
            Have a Design in Mind?
          </>
        }
        description="Let's turn your creative ideas into beautifully printed stickers."
        buttonText="Get Your Custom Quote"
        buttonHref="/request-a-quote?service=Custom%20Sticker%20Printing"
      />
    </>
  );
}