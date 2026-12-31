import type { Metadata } from "next";
import type { Locale, Messages } from "@/lib/i18n";
import { getMessages, languageAlternates, localizedPath } from "@/lib/i18n";
import { getPhotos } from "@/lib/photos";
import { getStay, siteUrl, type StaySlug } from "@/lib/stays";

const localeMap: Record<Locale, string> = {
  de: "de_DE",
  en: "en_GB",
  sr: "sr_RS",
};

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Ferienwohnungen Northeim",
  icons: { icon: "/icon.svg" },
};

export function createHomeMetadata(locale: Locale, messages: Messages): Metadata {
  const canonical = localizedPath(locale);
  const { hero } = getPhotos(messages);

  return {
    title: messages.metadata.title,
    description: messages.metadata.description,
    alternates: {
      canonical,
      languages: languageAlternates(),
    },
    openGraph: {
      title: messages.metadata.ogTitle,
      description: messages.metadata.ogDescription,
      url: canonical,
      siteName: "Ferienwohnungen Northeim",
      locale: localeMap[locale],
      type: "website",
      images: [
        {
          url: hero.src,
          width: 1920,
          height: 1440,
          alt: hero.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: messages.metadata.ogTitle,
      description: messages.metadata.ogDescription,
      images: [hero.src],
    },
  };
}

export function createStayMetadata(locale: Locale, slug: StaySlug): Metadata {
  const { path, title, description, image } = getStay(locale, slug);

  return {
    title,
    description,
    alternates: { canonical: path, languages: languageAlternates(slug) },
    openGraph: {
      title,
      description,
      url: path,
      locale: localeMap[locale],
      type: "website",
      siteName: "Ferienwohnungen Northeim",
      images: [{ url: image.src, alt: image.alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.src] },
  };
}

export function createLegalMetadata(
  locale: Locale,
  messages: Messages,
  page: "imprint" | "privacy",
): Metadata {
  const path = page === "imprint" ? "/impressum" : "/datenschutz";
  const content = messages.legal[page];

  return {
    title: content.metadataTitle,
    description: content.metadataDescription,
    alternates: {
      canonical: localizedPath(locale, path),
      languages: languageAlternates(path),
    },
  };
}

export function createTermsMetadata(locale: Locale): Metadata {
  const { metadataTitle } = getMessages(locale).legal.terms;
  return {
    title: `${metadataTitle} – Ferienwohnungen Northeim`,
    alternates: {
      canonical: localizedPath(locale, "/agb"),
      languages: languageAlternates("/agb"),
    },
    robots: { index: false },
  };
}
