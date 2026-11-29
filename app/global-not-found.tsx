import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { Home, Sparkles } from "lucide-react";
import "./globals.css";
import Button from "@/components/ui/Button";

/**
 * Global 404 for URLs that match no route at all. This app has two root layouts
 * (`(site)` and `(admin)`), so there is no single layout to compose an app-wide
 * 404 from; Next.js renders this file directly, bypassing layouts.
 */

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "404 — Page Not Found | GLOSPRINT Dubai",
  description: "The requested printing resource or page could not be located on GLOSPRINT.",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} ${playfairDisplay.variable} scroll-smooth antialiased overflow-x-clip dark`}
    >
      <body className="min-h-screen bg-[#000000] text-white font-sans selection:bg-[#D4AF37]/30 selection:text-white">
        <meta name="robots" content="noindex, nofollow" />
        <main className="min-h-screen flex items-center justify-center bg-[#050505] px-4 py-20">
          <div className="max-w-md mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#141416] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider rounded-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Page Not Located</span>
            </div>

            <h1 className="text-6xl sm:text-7xl font-light font-serif text-white">404</h1>

            <h2 className="text-xl sm:text-2xl font-serif text-white">
              The Requested Page Does Not Exist
            </h2>

            <p className="text-sm text-[#A1A1AA] font-light leading-relaxed">
              The page or printing resource you are looking for may have been moved, renamed, or
              is currently undergoing bespoke curation.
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
        </main>
      </body>
    </html>
  );
}
