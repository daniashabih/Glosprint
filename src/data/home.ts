import { IndustryItem, ProcessStep, FAQ } from "@/types";

export const whyChooseGlosprint = [
  {
    icon: "ShieldCheck",
    title: "Premium Printing Quality",
    description:
      "Every sticker and print job undergoes rigorous spectrophotometer color calibration, high-resolution prepress checks, and micron-level optical cutting for pristine edge clarity.",
  },
  {
    icon: "Palette",
    title: "Vibrant Full-Color Printing",
    description:
      "Powered by advanced UV-cured digital presses and Heidelberg technology delivering deep blacks, brilliant saturated pigments, and 100% accurate Pantone color matching.",
  },
  {
    icon: "Sparkles",
    title: "Custom Shapes and Sizes",
    description:
      "From intricate die-cut contours to kiss-cut sticker sheets and continuous roll formats, we cut any geometry, logo outline, or custom dimension with zero tooling fees.",
  },
  {
    icon: "Layers",
    title: "Durable Materials and Finishes",
    description:
      "Engineered with waterproof vinyl, oil-resistant BOPP, rainbow holographic foil, gloss, and soft-touch matte lamination tested to withstand UAE heat and sunlight.",
  },
  {
    icon: "Users",
    title: "Professional Branding Solutions",
    description:
      "Bespoke sticker printing and corporate branding collateral trusted by Dubai's top luxury brands, retail flagships, gourmet hospitality, and corporate agencies.",
  },
  {
    icon: "Zap",
    title: "Reliable Turnaround",
    description:
      "Fast 24 to 48-hour production with express same-day rush dispatch available across Dubai, Abu Dhabi, Sharjah, and doorstep delivery throughout the UAE.",
  },
];

export const industriesWeServe: IndustryItem[] = [
  {
    id: "corporate-finance",
    title: "Corporate & Finance",
    description:
      "High-stakes investment decks, annual reports, foiled corporate identity suites, and executive leather folios for DIFC and regional banking giants.",
    iconName: "Briefcase",
    typicalProducts: ["Executive Business Cards", "Annual Financial Reports", "Presentation Folders", "Letterheads & Envelopes"],
  },
  {
    id: "real-estate",
    title: "Luxury Real Estate",
    description:
      "Hardbound coffee-table lookbooks, architectural brochures, VIP handover gift boxes, and site hoarding signage for iconic Dubai developments.",
    iconName: "Building2",
    typicalProducts: ["Hardcover Property Lookbooks", "Sales Centre Brochures", "Handover Gift Boxes", "Acrylic Site Models & Signs"],
  },
  {
    id: "luxury-retail",
    title: "Retail, Fashion & Beauty",
    description:
      "Bespoke perfume cartons, magnetic rigid gift boxes, foiled swing tags, and grosgrain ribbon shopping bags for Dubai Mall and boutique houses.",
    iconName: "ShoppingBag",
    typicalProducts: ["Rigid Perfume Boxes", "Ribbon Shopping Bags", "Garment Swing Tags", "Cosmetic Outer Cartons"],
  },
  {
    id: "hospitality-events",
    title: "Hospitality & Dining",
    description:
      "Handcrafted leatherette menu covers, waterproof outdoor dining cards, table reservations, and VIP event invitations for 5-star hotels.",
    iconName: "Utensils",
    typicalProducts: ["Luxury Leather Menus", "Keycard Holders", "Event Invitations", "Cocktail Coasters"],
  },
  {
    id: "exhibitions-summits",
    title: "Exhibitions & Summits",
    description:
      "Turnkey trade show presence for DWTC, ADNEC, and global summits: tension fabric walls, aluminum roll-ups, flyers, and badge lanyards.",
    iconName: "Calendar",
    typicalProducts: ["Tension Fabric Backdrops", "Roll-Up Displays", "Urgent Same-Day Flyers", "Exhibitor Catalogues"],
  },
  {
    id: "healthcare-wellness",
    title: "Healthcare & Clinics",
    description:
      "Medical center directories, sterile product packaging, prescription folders, and hygienic signage for premier Dubai medical institutions.",
    iconName: "HeartPulse",
    typicalProducts: ["Patient File Folders", "Prescription Pads", "Medical Clinic Signage", "Sanitary Carton Sleeves"],
  },
];

export const creativeProcessSteps: ProcessStep[] = [
  {
    step: "01",
    number: 1,
    title: "Share Your Design",
    description: "Upload your artwork, vector logo, or creative illustration.",
    detail:
      "Submit your file in AI, PDF, PSD, PNG, or EPS format. Our prepress specialists review cutlines, bleeds, and 300+ DPI resolution to ensure flawless clarity.",
    iconName: "FileText",
  },
  {
    step: "02",
    number: 2,
    title: "Choose Material and Finish",
    description: "Select your ideal substrate, adhesive type, and protective lamination.",
    detail:
      "Choose from waterproof vinyl, iridescent holographic foil, crystal clear BOPP, or sticker roll formats with high-gloss UV or velvet matte lamination.",
    iconName: "Layers",
  },
  {
    step: "03",
    number: 3,
    title: "Approve Your Artwork",
    description: "Inspect and approve your precision digital die-line proof.",
    detail:
      "We provide a clear digital mockup displaying your custom cutline border, color representation, and exact millimeter dimensions before anything hits the press.",
    iconName: "FileCheck",
  },
  {
    step: "04",
    number: 4,
    title: "We Print and Deliver",
    description: "High-definition press production with express delivery across the UAE.",
    detail:
      "Printed on German and Swiss calibrated digital cutters, hand-inspected for perfection, and dispatched straight to your doorstep in Dubai, Abu Dhabi, and across the UAE.",
    iconName: "Truck",
  },
];

export const printingProcess: ProcessStep[] = creativeProcessSteps;

export const keyStats = [
  { value: "15+", label: "Print Specialties", sublabel: "Offset, Digital, Packaging & Signage" },
  { value: "24h", label: "Express Turnaround", sublabel: "Same-Day Emergency Service in Dubai" },
  { value: "100%", label: "Pantone Color Accuracy", sublabel: "ISO 12647-2 Certified Printing" },
  { value: "500K+", label: "Daily Production Capacity", sublabel: "Heidelberg Multi-Color Automation" },
];

export const generalFaqs: FAQ[] = [
  {
    question: "What printing services does GLOSPRINT specialize in?",
    answer:
      "GLOSPRINT is a full-spectrum commercial and luxury printing press in Dubai. We specialize in bespoke business cards, rigid presentation boxes, cosmetic and perfume packaging, corporate stationery, multi-page brochures, PUR-bound catalogues, architectural 3D signage, exhibition displays, and high-volume offset lithography.",
  },
  {
    question: "Can GLOSPRINT handle emergency or same-day printing in Dubai?",
    answer:
      "Yes. Our digital production atelier in Al Quoz operates high-speed digital presses capable of same-day and 24-hour turnaround for emergency event collateral, exhibition backdrops for DWTC, corporate pitch decks, and flyers.",
  },
  {
    question: "Do you provide physical prototypes and paper sample swatches before production?",
    answer:
      "Absolutely. For custom boxes and packaging, we construct precision structural CAD white mockups to test physical fit and weight. For color-critical publications and branding, we provide certified digital proofs and invited consultations in our Al Quoz showroom.",
  },
  {
    question: "What file formats and artwork parameters should I submit?",
    answer:
      "We recommend print-ready PDF files (PDF/X-1a or PDF/X-4) with fonts converted to outlines, images at 300+ DPI, CMYK color mode (or Pantone PMS codes for spot colors), and a standard 3mm bleed on all sides with crop marks.",
  },
  {
    question: "How does GLOSPRINT guarantee color accuracy across large offset runs?",
    answer:
      "Our multi-color German Heidelberg offset presses are calibrated under ISO 12647-2 color management standards with computerized inline spectrophotometers continuously scanning ink density across the entire print run.",
  },
  {
    question: "Do you deliver across Dubai, Abu Dhabi, and the rest of the UAE?",
    answer:
      "Yes. We operate our own dedicated temperature-controlled logistics fleet offering doorstep delivery across Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, and GCC cross-border dispatches.",
  },
];
