import { ArrowRight, MessageSquare, PhoneCall, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import { companyInfo } from "@/data/company";
import { createWhatsAppChatUrl } from "@/lib/whatsapp";

interface CtaBannerProps {
  badgeText?: string;
  heading?: React.ReactNode;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
}

export default function CtaBanner({
  badgeText = "Elevate Your Brand Today",
  heading = (
    <>
      Have a Design in Mind?
    </>
  ),
  description = "Let's turn your creative ideas into beautifully printed stickers.",
  buttonText = "Get Your Custom Quote",
  buttonHref = "/request-a-quote?service=Custom%20Sticker%20Printing",
}: CtaBannerProps) {
  const whatsappUrl = createWhatsAppChatUrl(
    "Hello GLOSPRINT, I have a design in mind and would like to get a custom quote for sticker printing."
  );

  return (
    <section className="relative overflow-hidden py-20 md:py-28 bg-[#14243A] border-t border-b border-[#14243A] text-white">
      {/* Subtle Copper Ambient Gradient Accents */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#B8734E]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#B8734E]/15 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#B8734E]/40 text-[#C98A63] text-xs font-semibold uppercase tracking-[0.25em] shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#C98A63]" />
          <span>{badgeText}</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light font-serif tracking-tight leading-tight text-white">
          {heading}
        </h2>

        <p className="text-base sm:text-lg text-[#DED8CE] max-w-2xl mx-auto leading-relaxed font-light">
          {description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            href={buttonHref}
            variant="gold"
            size="lg"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            {buttonText}
          </Button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 text-sm md:text-base font-semibold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-white border border-white/20 hover:border-[#C98A63] rounded-full transition-all duration-300 hover:-translate-y-0.5"
          >
            <MessageSquare className="w-4 h-4 text-[#C98A63]" />
            <span>Chat on WhatsApp</span>
          </a>

          <a
            href={`tel:${companyInfo.phone}`}
            className="inline-flex items-center gap-2 px-6 py-4 text-sm font-semibold uppercase tracking-wider text-[#DED8CE] hover:text-white transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-[#C98A63]" />
            <span>{companyInfo.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}