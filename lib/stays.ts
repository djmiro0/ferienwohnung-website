import { getMessages, localizedPath, type Locale } from "@/lib/i18n";
import { getPhotos } from "@/lib/photos";

export const siteUrl = "https://ferienwohnungen-northeim.com";
export const rentals = [
  {
    slug: "city-tiny-house",
    street: "Akazienstraße 9",
    latitude: 51.701745,
    longitude: 9.990545,
    guests: 4,
    bedrooms: 1,
    size: 42,
    checkinTime: "14:00",
    checkoutTime: "11:00",
    apartmentId: "3464021",
  },
  {
    slug: "ferienwohnung-langenholtensen",
    street: "Brunsteiner Straße 75",
    latitude: 51.723143,
    longitude: 10.022054,
    guests: 5,
    bedrooms: 2,
    size: 55,
    checkinTime: "15:00",
    checkoutTime: "12:00",
    apartmentId: "3526331",
  },
] as const;

export const businessSlug = "monteurwohnung-northeim";
export const staySlugs = [...rentals.map(({ slug }) => slug), businessSlug] as const;
export type StaySlug = (typeof staySlugs)[number];

export function getStay(locale: Locale, slug: StaySlug) {
  const messages = getMessages(locale);
  const { galleries, business } = getPhotos(messages);
  const path = localizedPath(locale, slug);

  if (slug === businessSlug) {
    return {
      messages, path, image: business,
      title: messages.business.pageTitle,
      description: messages.business.intro,
    };
  }

  const index = rentals.findIndex((rental) => rental.slug === slug);
  const item = messages.accommodations.items[index];
  return {
    messages, path, item,
    rental: rentals[index],
    photos: galleries[index],
    image: galleries[index][0],
    title: item.pageTitle,
    description: item.summary,
  };
}
