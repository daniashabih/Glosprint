import { ArrowRight, MessageSquare, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import { createWhatsAppChatUrl } from "@/lib/whatsapp";

export default function CtaBanner() {
  const whatsappUrl = createWhatsAppChatUrl();

  return (
    <section className="relative overflow-hidden py-14 sm:py-20 md:py-28 bg-[#18181B] border-t border-b border-[#14243A] text-white">
      {/* Subtle Copper Ambient Gradient Accents */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#D4AF37]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#D4AF37]/15 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6 sm:space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#D4AF37]/40 text-[#F3E5AB] text-xs font-semibold uppercase tracking-[0.25em] shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#F3E5AB]" />
          <span>Elevate Your Brand Today</span>
        </div>

        {/* Exact Heading from prompt */}
        <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-light font-serif tracking-tight leading-tight text-white">
          Ready to Bring Your <span className="gold-gradient-text font-normal font-serif">Ideas to Print?</span>
        </h2>

        {/* Exact Description from prompt */}
        <p className="text-sm sm:text-base lg:text-lg text-[#DED8CE] max-w-2xl mx-auto leading-relaxed font-light">
          Let&apos;s create something extraordinary for your brand.
        </p>

        {/* Exact Buttons from prompt */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2 sm:pt-4 w-full">
          <Button
            href="/request-a-quote"
            variant="gold"
            size="lg"
            icon={<ArrowRight className="w-4 h-4" />}
            className="w-full sm:w-auto"
            data-cta-name="Request a Quote"
            data-analytics-location="cta_banner"
          >
            Request a Quote
          </Button>

          <Button
            href="/contact"
            variant="secondary"
            size="lg"
            icon={<ArrowRight className="w-4 h-4" />}
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-white/25"
            data-cta-name="Contact Us"
            data-analytics-location="cta_banner"
          >
            Contact Us
          </Button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-location="cta_banner"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-[#F3E5AB] hover:text-white border border-[#D4AF37]/40 hover:border-[#F3E5AB] rounded-full transition-all duration-300 min-h-[44px]"
          >
            <MessageSquare className="w-4 h-4 text-[#F3E5AB]" />
            <span>WhatsApp Direct</span>
          </a>
        </div>
      </div>
    </section>
  );
}
