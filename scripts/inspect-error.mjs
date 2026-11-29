async function testLocalBusiness() {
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
    siteUrl: "https://www.glosprint.net",
  };

  const localBusinessSchema = {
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

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${companyInfo.siteUrl}/contact#webpage`,
    name: "Contact Us | GLOSPRINT — Printing Press Dubai",
    description: "Contact GLOSPRINT in Dubai for quotations and consultations. Located in Al Quoz Industrial 3. Call +971 4 345 8921 or message our WhatsApp team.",
    url: `${companyInfo.siteUrl}/contact`,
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
    },
  };

  for (const [title, s] of [["LocalBusiness", localBusinessSchema], ["ContactPage", contactPageSchema]]) {
    const html = `<!DOCTYPE html><html><head><script type="application/ld+json">${JSON.stringify(s)}</script></head><body></body></html>`;
    const res = await fetch('https://validator.schema.org/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ html })
    });
    const text = await res.text();
    const clean = text.replace(/^\)\]\}'/, '').trim();
    const data = JSON.parse(clean);
    console.log(`${title}: Errors = ${data.tripleGroups[0]?.numErrors || 0}, Warnings = ${data.tripleGroups[0]?.numWarnings || 0}`);
  }
}

testLocalBusiness();
