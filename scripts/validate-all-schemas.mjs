import fs from 'fs';

// Helper to test a JSON-LD payload with validator.schema.org
async function validateWithSchemaOrg(name, jsonLd) {
  const html = `<!DOCTYPE html>
<html>
<head>
<title>${name}</title>
<script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
</script>
</head>
<body></body>
</html>`;

  try {
    const res = await fetch('https://validator.schema.org/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ html })
    });
    const text = await res.text();
    // Strip XSSI prefix )]}'
    const cleanText = text.replace(/^\)\]\}'/, '').trim();
    const data = JSON.parse(cleanText);

    let totalErrors = 0;
    let totalWarnings = 0;
    const errorDetails = [];

    if (data.tripleGroups) {
      for (const group of data.tripleGroups) {
        totalErrors += group.numErrors || 0;
        totalWarnings += group.numWarnings || 0;
        if (group.nodes) {
          for (const node of group.nodes) {
            if (node.errors && node.errors.length > 0) {
              errorDetails.push(...node.errors.map(e => `[${node.typeGroup}] ${e.message || JSON.stringify(e)}`));
            }
            if (node.properties) {
              for (const prop of node.properties) {
                if (prop.errors && prop.errors.length > 0) {
                  errorDetails.push(...prop.errors.map(e => `[${prop.pred}] ${e.message || JSON.stringify(e)}`));
                }
              }
            }
          }
        }
      }
    }

    console.log(`=== ${name} ===`);
    console.log(`Entities found: ${data.numObjects || 0}`);
    console.log(`Errors: ${totalErrors}, Warnings: ${totalWarnings}`);
    if (errorDetails.length > 0) {
      console.log('Errors / Warnings details:', errorDetails);
    }
    console.log('');
    return { name, totalErrors, totalWarnings, errorDetails };
  } catch (err) {
    console.error(`Validation failed for ${name}:`, err.message);
    return { name, totalErrors: 1, totalWarnings: 0, errorDetails: [err.message] };
  }
}

// We will test all schemas
async function run() {
  const companyInfo = {
    name: "GLOSPRINT",
    legalName: "Glosprint Creative & Commercial Printing LLC",
    tagline: "Premium Printing & Creative Branding Solutions",
    description: "Dubai's premier commercial printing and creative branding house specializing in corporate printing, custom luxury packaging, high-definition marketing collateral, promotional merchandise, and precision signage with dedicated professional service.",
    foundingYear: "2018",
    phone: "+971 4 345 8921",
    email: "info@glosprint.net",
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
    socialLinks: {
      instagram: "https://instagram.com/glosprint.ae",
      linkedin: "https://linkedin.com/company/glosprint",
      facebook: "https://facebook.com/glosprint.ae",
    },
    siteUrl: "https://www.glosprint.net",
  };

  // 1. Organization
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${companyInfo.siteUrl}/#organization`,
    name: companyInfo.name,
    legalName: companyInfo.legalName,
    url: companyInfo.siteUrl,
    logo: `${companyInfo.siteUrl}/logo/glosprint-logo-full.png`,
    slogan: companyInfo.tagline,
    description: companyInfo.description,
    foundingDate: companyInfo.foundingYear,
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

  // 2. LocalBusiness
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "PrintShop"],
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

  // 3. WebSite
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${companyInfo.siteUrl}/#website`,
    name: companyInfo.name,
    alternateName: "Glosprint Printing Press Dubai",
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
  };

  // 4. Service
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${companyInfo.siteUrl}/services/business-card-printing#service`,
    name: "Business Card Printing",
    serviceType: "Business Card Printing",
    description: "Make an indelible first impression with bespoke luxury business cards crafted on heavyweight cotton, velvet soft-touch, gold foil stamped, and edge-gilded stocks.",
    url: `${companyInfo.siteUrl}/services/business-card-printing`,
    image: "https://images.unsplash.com/photo-1589330694653-dad6d3240a2b?auto=format&fit=crop&w=1200&q=80",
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
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Business Card Customization Options",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Paper Stock",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Business Card Printing - 350gsm Silk Artboard",
              },
            },
          ],
        },
      ],
    },
  };

  // 5. BreadcrumbList
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${companyInfo.siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${companyInfo.siteUrl}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Business Card Printing",
        item: `${companyInfo.siteUrl}/services/business-card-printing`,
      },
    ],
  };

  // 6. ContactPage
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${companyInfo.siteUrl}/contact#webpage`,
    name: "Contact Us | GLOSPRINT — Printing Press Dubai",
    description: "Contact GLOSPRINT in Dubai for quotations and consultations. Located in Al Quoz Industrial 3. Call +971 4 345 8921 or message our WhatsApp team.",
    url: `${companyInfo.siteUrl}/contact`,
    mainEntity: {
      "@type": ["LocalBusiness", "PrintShop"],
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
    },
  };

  // 7. FAQPage
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Where is GLOSPRINT located in Dubai?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "GLOSPRINT is located in Unit 14, Street 18B, Al Quoz Industrial Area 3, Dubai, UAE.",
        },
      },
      {
        "@type": "Question",
        name: "What is your standard production turnaround time?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Standard turnaround is 3 to 5 business days following final artwork proof approval.",
        },
      },
    ],
  };

  await validateWithSchemaOrg("1. Organization", orgSchema);
  await validateWithSchemaOrg("2. LocalBusiness", localBusinessSchema);
  await validateWithSchemaOrg("3. WebSite", websiteSchema);
  await validateWithSchemaOrg("4. Service", serviceSchema);
  await validateWithSchemaOrg("5. BreadcrumbList", breadcrumbSchema);
  await validateWithSchemaOrg("6. ContactPage", contactPageSchema);
  await validateWithSchemaOrg("7. FAQPage", faqSchema);
}

run();
