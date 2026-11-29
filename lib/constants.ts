/**
 * Glosprint Core Constants
 * Premium Printing Press in Dubai, UAE
 */

import { SITE_URL as CONFIG_SITE_URL } from "@/config/seo";

export const BRAND_NAME = "GLOSPRINT";
export const BRAND_LEGAL_NAME = "Glosprint Creative & Commercial Printing LLC";
export const BRAND_TAGLINE = "Premium Printing & Creative Branding Solutions";
export const BRAND_LOCATION = "Dubai, United Arab Emirates";
export const SITE_URL = CONFIG_SITE_URL;

export const DUBAI_SEO_KEYWORDS = [
  "Printing Press Dubai",
  "Printing Services Dubai",
  "Sticker Printing Dubai",
  "Business Card Printing Dubai",
  "Flyer Printing Dubai",
  "Brochure Printing Dubai",
  "Packaging Printing Dubai",
  "Label Printing Dubai",
  "Luxury Printing Press UAE",
  "Commercial Printing Dubai",
  "Digital Printing Dubai",
  "Offset Printing Dubai",
  "Custom Box Printing Dubai",
  "Gold Foil Business Cards Dubai",
  "Die-Cut Stickers Dubai",
  "Corporate Stationery Dubai",
] as const;

export const CONTACT_INFO = {
  phone: "+971 4 345 8921",
  phoneDisplay: "+971 4 345 8921",
  whatsappNumber: "+971508921764",
  whatsappDisplay: "+971 50 892 1764",
  email: "info@glosprint.net",
  quoteEmail: "quotes@glosprint.net",
  address: {
    street: "Unit 14, Street 18B, Al Quoz Industrial Area 3",
    neighborhood: "Al Quoz",
    city: "Dubai",
    region: "Dubai Emirate",
    country: "United Arab Emirates",
    countryCode: "AE",
    postalCode: "00000",
  },
  geo: {
    latitude: 25.1328,
    longitude: 55.2341,
  },
  openingHours: "Mon – Sat: 8:30 AM – 7:30 PM (GST)",
} as const;

export const TURNAROUND_TIMES = {
  express: "24 – 48 Hours in Dubai",
  standard: "3 – 5 Business Days",
  customFinishing: "3 – 5 Working Days (Foil Stamping, Embossing, Edge Gilding)",
} as const;
