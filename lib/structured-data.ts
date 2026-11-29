import { companyInfo } from "@/data/company";
import { FAQ, Service, BlogPost, Product } from "@/types";

/**
 * Generates WebSite structured data with SearchAction for Sitelinks Searchbox.
 */
export function createWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${companyInfo.siteUrl}/#website`,
    name: companyInfo.name,
    alternateName: ["GLOSPRINT Dubai", "Glosprint Printing Press"],
    url: companyInfo.siteUrl,
    description: companyInfo.description,
    publisher: {
      "@id": `${companyInfo.siteUrl}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${companyInfo.siteUrl}/products?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    inLanguage: "en",
  };
}

/**
 * Generates Organization structured data with verified business information.
 */
export function createOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${companyInfo.siteUrl}/#organization`,
    name: companyInfo.name,
    legalName: companyInfo.legalName,
    alternateName: "Glosprint Printing Press Dubai",
    url: companyInfo.siteUrl,
    logo: {
      "@type": "ImageObject",
      "@id": `${companyInfo.siteUrl}/#logo`,
      url: `${companyInfo.siteUrl}/logo/glosprint-logo-full.png`,
      contentUrl: `${companyInfo.siteUrl}/logo/glosprint-logo-full.png`,
      caption: `${companyInfo.name} — Premium Printing Press Dubai`,
      width: 900,
      height: 535,
    },
    image: `${companyInfo.siteUrl}/logo/glosprint-logo-full.png`,
    slogan: companyInfo.tagline,
    description: companyInfo.description,
    foundingDate: companyInfo.foundingYear,
    telephone: companyInfo.phone,
    email: companyInfo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: companyInfo.address.street,
      addressLocality: companyInfo.address.city,
      addressRegion: companyInfo.address.region,
      postalCode: companyInfo.address.postalCode,
      addressCountry: companyInfo.address.countryCode,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: companyInfo.phone,
        contactType: "customer service",
        email: companyInfo.email,
        areaServed: ["AE", "SA", "QA", "OM", "KW", "BH"],
        availableLanguage: ["English", "Arabic"],
      },
      {
        "@type": "ContactPoint",
        telephone: companyInfo.phone,
        contactType: "sales",
        email: companyInfo.quoteEmail,
        areaServed: ["AE", "SA", "QA", "OM", "KW", "BH"],
        availableLanguage: ["English", "Arabic"],
      },
    ],
    sameAs: [
      companyInfo.socialLinks.instagram,
      companyInfo.socialLinks.linkedin,
      companyInfo.socialLinks.facebook,
    ],
  };
}

/**
 * Generates LocalBusiness structured data with verified physical showroom & atelier details in Al Quoz, Dubai.
 */
export function createLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${companyInfo.siteUrl}/#localbusiness`,
    name: companyInfo.name,
    legalName: companyInfo.legalName,
    alternateName: "Glosprint Printing Press Dubai",
    description: companyInfo.description,
    url: companyInfo.siteUrl,
    logo: `${companyInfo.siteUrl}/logo/glosprint-logo-full.png`,
    image: `${companyInfo.siteUrl}/logo/glosprint-logo-full.png`,
    telephone: companyInfo.phone,
    email: companyInfo.email,
    priceRange: "$$$",
    currenciesAccepted: "AED, USD",
    paymentAccepted: "Cash, Credit Card, Bank Transfer",
    hasMap: `https://www.google.com/maps/search/?api=1&query=${companyInfo.geo.latitude},${companyInfo.geo.longitude}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: companyInfo.address.street,
      addressLocality: companyInfo.address.city,
      addressRegion: companyInfo.address.region,
      postalCode: companyInfo.address.postalCode,
      addressCountry: companyInfo.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: companyInfo.geo.latitude,
      longitude: companyInfo.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "08:30",
        closes: "19:30",
      },
    ],
    areaServed: [
      {
        "@type": "City",
        name: "Dubai",
      },
      {
        "@type": "Country",
        name: "United Arab Emirates",
      },
    ],
    parentOrganization: {
      "@id": `${companyInfo.siteUrl}/#organization`,
    },
  };
}

/**
 * Generates ContactPage structured data linking to the LocalBusiness entity.
 */
export function createContactPageSchema() {
  const pageUrl = `${companyInfo.siteUrl}/contact`;

  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: `Contact Us | ${companyInfo.name} — Printing Press Dubai`,
    description: `Contact ${companyInfo.name} in Dubai for quotations and consultations. Located in Al Quoz Industrial 3. Call ${companyInfo.phone} or message our WhatsApp team.`,
    isPartOf: {
      "@id": `${companyInfo.siteUrl}/#website`,
    },
    mainEntity: {
      "@type": "LocalBusiness",
      "@id": `${companyInfo.siteUrl}/#localbusiness`,
      name: companyInfo.name,
      legalName: companyInfo.legalName,
      url: companyInfo.siteUrl,
      telephone: companyInfo.phone,
      email: companyInfo.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: companyInfo.address.street,
        addressLocality: companyInfo.address.city,
        addressRegion: companyInfo.address.region,
        postalCode: companyInfo.address.postalCode,
        addressCountry: companyInfo.address.countryCode,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: companyInfo.geo.latitude,
        longitude: companyInfo.geo.longitude,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "08:30",
          closes: "19:30",
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: companyInfo.phone,
        contactType: "customer service",
        email: companyInfo.email,
        areaServed: ["AE", "SA", "QA", "OM", "KW", "BH"],
        availableLanguage: ["English", "Arabic"],
      },
    },
  };
}

/**
 * Generates BreadcrumbList structured data with absolute URLs.
 */
export function createBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const fullUrl = item.url.startsWith("http")
        ? item.url
        : `${companyInfo.siteUrl}${item.url.startsWith("/") ? item.url : `/${item.url}`}`;

      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: fullUrl,
      };
    }),
  };
}

/**
 * Generates Service structured data with provider details and customization options.
 */
export function createServiceSchema(service: Service) {
  const serviceUrl = `${companyInfo.siteUrl}/services/${service.slug}`;
  const heroImgUrl = service.heroImage.startsWith("http")
    ? service.heroImage
    : `${companyInfo.siteUrl}${service.heroImage.startsWith("/") ? service.heroImage : `/${service.heroImage}`}`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: service.name,
    serviceType: service.name,
    category: service.category,
    description: service.shortDescription,
    url: serviceUrl,
    image: heroImgUrl,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${companyInfo.siteUrl}/#localbusiness`,
      name: companyInfo.name,
      telephone: companyInfo.phone,
      url: companyInfo.siteUrl,
      address: {
        "@type": "PostalAddress",
        streetAddress: companyInfo.address.street,
        addressLocality: companyInfo.address.city,
        addressRegion: companyInfo.address.region,
        postalCode: companyInfo.address.postalCode,
        addressCountry: companyInfo.address.countryCode,
      },
    },
    areaServed: [
      {
        "@type": "City",
        name: "Dubai",
      },
      {
        "@type": "Country",
        name: "United Arab Emirates",
      },
    ],
    termsOfService: `${companyInfo.siteUrl}/request-a-quote`,
    hasOfferCatalog:
      service.options && service.options.length > 0
        ? {
            "@type": "OfferCatalog",
            name: `${service.name} Customization Options`,
            itemListElement: service.options.map((opt) => ({
              "@type": "OfferCatalog",
              name: opt.category,
              itemListElement: (opt.choices || []).map((choice) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: `${service.name} — ${choice}`,
                },
              })),
            })),
          }
        : undefined,
  };
}

/**
 * Generates FAQPage structured data only where valid FAQs exist.
 */
export function createFAQSchema(faqs: FAQ[] | undefined | null) {
  if (!faqs || faqs.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generates Product structured data.
 * Does not invent fake reviews, ratings, or prices; reflects the quote-on-request commercial model.
 */
export function createProductSchema(product: Product) {
  const productUrl = `${companyInfo.siteUrl}/products/${product.slug}`;
  const images = (product.galleryImages || [product.heroImage]).map((img) =>
    img.startsWith("http")
      ? img
      : `${companyInfo.siteUrl}${img.startsWith("/") ? img : `/${img}`}`
  );

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: product.name,
    image: images,
    description: product.shortDescription,
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: companyInfo.name,
    },
    category: product.categoryName,
    url: productUrl,
    offers: {
      "@type": "Offer",
      url: productUrl,
      availability: "https://schema.org/InStock",
      priceCurrency: "AED",
      price: "0",
      priceValidUntil: "2027-12-31",
      description:
        "Custom quotation based on material, quantity, and luxury finish specifications.",
      seller: {
        "@type": "Organization",
        "@id": `${companyInfo.siteUrl}/#organization`,
        name: companyInfo.name,
      },
    },
  };
}

/**
 * Generates Article structured data for blog posts.
 */
export function createArticleSchema(post: BlogPost) {
  const postUrl = `${companyInfo.siteUrl}/blog/${post.slug}`;
  const postImage = post.image.startsWith("http")
    ? post.image
    : `${companyInfo.siteUrl}${post.image.startsWith("/") ? post.image : `/${post.image}`}`;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${postUrl}#article`,
    headline: post.title,
    description: post.excerpt,
    image: postImage,
    datePublished: post.publishDate,
    dateModified: post.publishDate,
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${companyInfo.siteUrl}/#organization`,
      name: companyInfo.name,
      logo: {
        "@type": "ImageObject",
        url: `${companyInfo.siteUrl}/logo/glosprint-logo-full.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
  };
}
