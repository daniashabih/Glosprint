import { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import StickerTypes from "@/components/sections/StickerTypes";
import BusinessCardsSection from "@/components/sections/BusinessCardsSection";
import ServicesGrid from "@/components/sections/ServicesGrid";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import PortfolioPreview from "@/components/sections/PortfolioPreview";
import HowItWorks from "@/components/sections/HowItWorks";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FaqSection from "@/components/sections/FaqSection";
import CtaBanner from "@/components/sections/CtaBanner";
import JsonLd from "@/components/seo/JsonLd";
import { generalFaqs } from "@/data/home";
import { createFAQSchema } from "@/lib/structured-data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Printing Press Dubai | Luxury Printing Services | GLOSPRINT",
  description:
    "Dubai's premier printing press for luxury business cards, custom die-cut stickers, packaging boxes, brochures & corporate stationery. Fast UAE delivery. Get a quote.",
  canonicalPath: "/",
  keywords: [
    "Printing Press Dubai",
    "Printing Services Dubai",
    "Luxury Printing Press UAE",
    "Custom Sticker Printing Dubai",
    "Business Card Printing Dubai",
    "Packaging Printing Dubai",
    "Commercial Printing Dubai",
    "Offset Printing Dubai",
    "Digital Printing Dubai",
    "Flyer and Brochure Printing Dubai",
  ],
});

export default function Home() {
  const faqSchema = createFAQSchema(generalFaqs);

  return (
    <>
      {faqSchema && <JsonLd data={faqSchema} />}

      {/* 3. Hero Section – Full-width edge-to-edge product photography & content */}
      <Hero />

      {/* 4. Sticker Printing Section – "Stickers That Make Your Brand Stick." */}
      <StickerTypes />

      {/* 5. Business Card Printing Section – "First Impressions Start with a Business Card." */}
      <BusinessCardsSection />

      {/* 6. Our Printing Services – 8-service image-based grid */}
      <ServicesGrid />

      {/* 7. Featured Products – Modern product showcase */}
      <FeaturedProducts />

      {/* 8. Why Choose Glosprint? – 6 Pillars with clean layout */}
      <WhyChooseUs />

      {/* 9. Portfolio / Our Recent Work – 6-Project visual gallery */}
      <PortfolioPreview />

      {/* 10. How It Works – 4-Step streamlined workflow */}
      <HowItWorks />

      {/* 11. Testimonials – Verified client feedback */}
      <TestimonialsSection />

      {/* 12. FAQ Section – Stickers, cards, paper stocks & turnaround */}
      <FaqSection />

      {/* 13. Final CTA Section – "Ready to Bring Your Ideas to Print?" */}
      <CtaBanner />
    </>
  );
}
