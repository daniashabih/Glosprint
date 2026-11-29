import type { Metadata } from "next";
import { Home, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "404 — Page Not Found",
  description: "The requested printing resource or page could not be located on GLOSPRINT.",
  noIndex: true,
});

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#050505] px-4 py-20">
      <div className="max-w-md mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#141416] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider rounded-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Page Not Located</span>
        </div>

        <h1 className="text-6xl sm:text-7xl font-light font-serif text-white">
          404
        </h1>

        <h2 className="text-xl sm:text-2xl font-serif text-white">
          The Requested Page Does Not Exist
        </h2>

        <p className="text-sm text-[#A1A1AA] font-light leading-relaxed">
          The page or printing resource you are looking for may have been moved, renamed, or is currently undergoing bespoke curation.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button href="/" variant="primary" size="md" icon={<Home className="w-4 h-4" />}>
            Return Home
          </Button>
          <Button href="/services" variant="secondary" size="md">
            Browse Services
          </Button>
        </div>
      </div>
    </div>
  );
}
