import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/ui/FloatingActions";
import JsonLd from "@/components/seo/JsonLd";
import GoogleAnalytics from "@/components/seo/GoogleAnalytics";
import GoogleTagManager from "@/components/seo/GoogleTagManager";
import { companyInfo } from "@/data/company";
import {
  createOrganizationSchema,
  createLocalBusinessSchema,
  createWebSiteSchema,
} from "@/lib/structured-data";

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
  title: {
    default: "GLOSPRINT — Premium Printing Press in Dubai | Luxury Printing Services",
    template: "%s | GLOSPRINT Dubai",
  },
  description:
    "Dubai's premier luxury printing press. Specializing in bespoke business card printing, custom sticker printing, luxury packaging, brochures, flyers, and corporate stationery with express delivery across Dubai and the UAE.",
  keywords: [
    "Printing Press Dubai",
    "Printing Services Dubai",
    "Sticker Printing Dubai",
    "Business Card Printing Dubai",
    "Flyer Printing Dubai",
    "Brochure Printing Dubai",
    "Packaging Printing Dubai",
    "Label Printing Dubai",
    "Printing Press in Dubai",
    "Printing Services in Dubai",
    "Best Printing Company in Dubai",
    "Offset Printing Dubai",
    "Digital Printing Dubai",
    "Corporate Printing Dubai",
    "Promotional Merchandise Dubai",
    "Custom Packaging Dubai",
  ],
  metadataBase: new URL(companyInfo.siteUrl),
  alternates: {
    canonical: companyInfo.siteUrl,
  },
  openGraph: {
    title: "GLOSPRINT — Premium Printing Press & Luxury Branding in Dubai",
    description:
      "Dubai's premier commercial printing house for luxury packaging, gold foil business cards, die-cut stickers, brochures, corporate stationery, and large format displays.",
    url: companyInfo.siteUrl,
    siteName: "GLOSPRINT Dubai",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "/logo/glosprint-logo-full.png",
        width: 900,
        height: 535,
        alt: "GLOSPRINT — Premium Printing Press Dubai, UAE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GLOSPRINT — Premium Printing Press Dubai",
    description:
      "Premium printing solutions, custom stickers, foil business cards, luxury packaging, and creative branding in Dubai, UAE.",
    images: ["/logo/glosprint-logo-full.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/logo/glosprint-icon.png",
    apple: "/logo/glosprint-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgSchema = createOrganizationSchema();
  const localBusinessSchema = createLocalBusinessSchema();
  const websiteSchema = createWebSiteSchema();

  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} ${playfairDisplay.variable} scroll-smooth antialiased overflow-x-clip dark`}
    >
      <head>
        <link rel="icon" href="/logo/glosprint-icon.png" />
      </head>
      <body className="min-h-screen flex flex-col bg-[#000000] text-white font-sans selection:bg-[#D4AF37]/30 selection:text-white">
        <GoogleTagManager />
        <GoogleAnalytics />
        <JsonLd data={orgSchema} />
        <JsonLd data={localBusinessSchema} />
        <JsonLd data={websiteSchema} />
        <Header />
        <main className="flex-1 bg-[#000000] text-white">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
