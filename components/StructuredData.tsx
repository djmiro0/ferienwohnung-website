import { localizedPath, type Locale, type Messages } from "@/lib/i18n";
import { getPhotos } from "@/lib/photos";
import { rentals, siteUrl, type StaySlug } from "@/lib/stays";

const contact = {
  telephone: ["+49 172 8690737", "+49 151 22030572"],
  email: "info@ferienwohnungen-northeim.com",
};

export function StructuredData({ locale, messages, slug }: {
  locale: Locale;
  messages: Messages;
  slug?: StaySlug;
}) {
  const { galleries, hero } = getPhotos(messages);
  const business = {
    "@type": "LodgingBusiness",
    "@id": `${siteUrl}/#business`,
    name: "Ferienwohnungen Northeim",
    url: siteUrl + localizedPath(locale),
    image: siteUrl + hero.src,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Helene-Weber-Ring 17",
      postalCode: "37154",
      addressLocality: "Northeim",
      addressCountry: "DE",
    },
    ...contact,
  };

  const listings = rentals.map((rental, index) => {
    const item = messages.accommodations.items[index];
    const { latitude, longitude, checkinTime, checkoutTime } = rental;
    return {
      "@type": "VacationRental",
      "@id": `${siteUrl}/${rental.slug}#rental`,
      identifier: rental.slug,
      parentOrganization: { "@id": business["@id"] },
      url: siteUrl + localizedPath(locale, rental.slug),
      name: item.name,
      description: item.summary,
      image: galleries[index].map(({ src }) => siteUrl + src),
      ...contact,
      address: {
        "@type": "PostalAddress",
        streetAddress: rental.street,
        addressLocality: "Northeim",
        addressRegion: "Niedersachsen",
        postalCode: "37154",
        addressCountry: "DE",
      },
      geo: { "@type": "GeoCoordinates", latitude, longitude },
      latitude,
      longitude,
      checkinTime,
      checkoutTime,
      petsAllowed: false,
      containsPlace: {
        "@type": "Accommodation",
        additionalType: "EntirePlace",
        occupancy: { "@type": "QuantitativeValue", value: rental.guests },
        floorSize: { "@type": "QuantitativeValue", value: rental.size, unitCode: "MTK" },
        numberOfBedrooms: rental.bedrooms,
        amenityFeature: item.amenities.map((name) => ({
          "@type": "LocationFeatureSpecification", name, value: true,
        })),
      },
    };
  });

  const faq = {
    "@type": "FAQPage",
    mainEntity: messages.faq.items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  const graph = slug
    ? [business, ...listings.filter((listing) => listing.identifier === slug)]
    : [business, ...listings, faq];
  const data = { "@context": "https://schema.org", "@graph": graph };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
