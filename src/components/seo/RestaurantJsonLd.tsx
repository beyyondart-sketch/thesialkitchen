import { site } from "@/config/site";

/**
 * Generates Schema.org Restaurant JSON-LD structured data from the central
 * configuration (`src/config/site.ts`). Never outputs fake aggregate ratings.
 */
export function RestaurantJsonLd() {
  const openingHoursSpecification = site.hours
    .filter((h) => h.open && h.close)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${h.day}`,
      opens: h.open,
      closes: h.close,
    }));

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: `${site.name} — ${site.descriptor}`,
    description: site.description,
    url: site.url,
    image: [`${site.url}/og-image.jpg`],
    telephone: site.contact.phone,
    email: site.contact.email,
    priceRange: site.priceRange,
    servesCuisine: site.servesCuisine,
    acceptsReservations: "True",
    hasMenu: `${site.url}/menu`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.contact.streetAddress,
      addressLocality: site.contact.locality,
      addressRegion: site.contact.region,
      postalCode: site.contact.postalCode,
      addressCountry: site.contact.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.contact.geo.latitude,
      longitude: site.contact.geo.longitude,
    },
    openingHoursSpecification,
  };

  if (site.reviews.aggregate) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: site.reviews.aggregate.ratingValue,
      reviewCount: site.reviews.aggregate.reviewCount,
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
