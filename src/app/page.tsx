import Hero from "@/components/sections/Hero";
import StickerTypes from "@/components/sections/StickerTypes";
import StickerGallery from "@/components/sections/StickerGallery";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import HowItWorks from "@/components/sections/HowItWorks";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import ShowcasesSection from "@/components/sections/ShowcasesSection";
import FinishesShowcase from "@/components/sections/FinishesShowcase";
import CapabilitiesSection from "@/components/sections/CapabilitiesSection";
import PortfolioPreview from "@/components/sections/PortfolioPreview";
import IndustriesSection from "@/components/sections/IndustriesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FaqSection from "@/components/sections/FaqSection";
import CtaBanner from "@/components/sections/CtaBanner";
import JsonLd from "@/components/seo/JsonLd";
import { generalFaqs } from "@/data/home";
import { createFAQSchema, createOrganizationSchema } from "@/lib/structured-data";

export default function Home() {
  const faqSchema = createFAQSchema(generalFaqs);
  const organizationSchema = createOrganizationSchema();

  return (
    <>
      {organizationSchema && <JsonLd data={organizationSchema} />}
      {faqSchema && <JsonLd data={faqSchema} />}

      {/* 1. Homepage Hero Section: Custom Stickers That Stick. */}
      <Hero />

      {/* 2. Sticker Printing Categories (6 Premium Cards) */}
      <StickerTypes />

      {/* 3. Sticker Showcase Gallery (Mountain, Illustrated, Business Logo, Holographic, Packaging, etc.) */}
      <StickerGallery />

      {/* 4. Why Choose Glosprint? (6 Value Pillars) */}
      <WhyChooseUs />

      {/* 5. Our Creative Process (4 Steps) */}
      <HowItWorks />

      {/* 6. Popular Printing Products */}
      <FeaturedProducts />

      {/* 7. Core Craftsmanship Showcases: Business Cards, Packaging, Stationery */}
      <ShowcasesSection />

      {/* 8. Luxury Finishes Showcase */}
      <FinishesShowcase />

      {/* 9. Manufacturing Capabilities */}
      <CapabilitiesSection />

      {/* 10. Featured Portfolio */}
      <PortfolioPreview />

      {/* 11. Industries Served */}
      <IndustriesSection />

      {/* 12. Customer Testimonials */}
      <TestimonialsSection />

      {/* 13. Frequently Asked Questions */}
      <FaqSection />

      {/* 14. Homepage CTA Banner */}
      <CtaBanner
        badgeText="Custom Sticker Studio Dubai"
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