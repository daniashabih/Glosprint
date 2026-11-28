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
import { createFAQSchema, createOrganizationSchema } from "@/lib/structured-data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "GLOSPRINT — Premium Printing Press in Dubai | Luxury Printing Services",
  description:
    "Dubai's premier luxury printing press. Specializing in bespoke business card printing, custom sticker printing, luxury packaging, brochures, flyers, and corporate stationery with express delivery across Dubai and the UAE.",
  canonicalPath: "/",
});

export default function Home() {
  const faqSchema = createFAQSchema(generalFaqs);
  const organizationSchema = createOrganizationSchema();

  return (
    <>
      {organizationSchema && <JsonLd data={organizationSchema} />}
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
