import Image from "next/image";
import Link from "next/link";
import { AccommodationDetails } from "@/components/AccommodationDetails";
import { Gallery } from "@/components/Gallery";
import { HeroBookingSearch } from "@/components/HeroBookingSearch";
import { RevealObserver } from "@/components/RevealObserver";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StructuredData } from "@/components/StructuredData";
import { localizedPath, type Locale } from "@/lib/i18n";
import { getStay, rentals, type StaySlug } from "@/lib/stays";

export function StayPage({ locale, slug }: { locale: Locale; slug: StaySlug }) {
  const { messages, image, item, photos, rental, title, description } = getStay(locale, slug);
  const { business, accommodations, booking } = messages;

  return (
    <>
      <SiteHeader locale={locale} slug={slug} copy={{ common: messages.common, navigation: messages.navigation }} />
      <RevealObserver key={slug} />
      <main className="stay-page" id="start" tabIndex={-1} lang={messages.htmlLang}>
        <section className="hero">
          <Image className="hero-image" src={image.src} alt={image.alt} fill preload sizes="100vw" />
          <div className="hero-shade" />
          <div className="hero-content page-shell">
            <p className="eyebrow hero-eyebrow">{item?.eyebrow ?? business.eyebrow}</p>
            <h1>{title}</h1>
            <p className="hero-lead">{description}</p>
            <HeroBookingSearch key={slug} copy={messages.bookingSearch} initialApartment={rental?.apartmentId} />
            <p className="booking-cancellation">
              <Link href={localizedPath(locale, "/agb")}>{booking.cancellation}</Link>
            </p>
          </div>
        </section>

        <section className="page-shell section-padding">
          <div className="direct-grid stay-intro" data-reveal>
            <h2>{item?.headline ?? business.title}</h2>
            <div>
              <p>{item?.layout ?? business.planning}</p>
              <p>{item?.directions ?? business.travel}</p>
              <p>{messages.location.region}</p>
              <p>{booking.priceNote}</p>
            </div>
          </div>
          {item ? (
            <>
              <Gallery name={item.name} photos={photos} copy={messages.gallery} />
              <AccommodationDetails accommodation={item} messages={messages} />
            </>
          ) : (
            <div className="direct-grid" data-reveal>
              <div>
                <h2>{business.teamTitle}</h2>
                <ul className="amenity-list">
                  {business.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
                </ul>
                <a
                  className="button button-dark"
                  href={`mailto:info@ferienwohnungen-northeim.com?subject=${encodeURIComponent(business.mailSubject)}`}
                >
                  {business.cta} ↗
                </a>
              </div>
              <ul className="benefit-list">
                {accommodations.items.map((place, index) => (
                  <li key={place.id}>
                    <span>0{index + 1}</span>
                    <div>
                      <strong>{place.name}</strong>
                      <p>{place.layout}</p>
                      <Link className="text-link" href={localizedPath(locale, rentals[index].slug)}>
                        {place.pageTitle} →
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </main>
      <SiteFooter locale={locale} messages={messages} />
      <StructuredData locale={locale} messages={messages} slug={slug} />
    </>
  );
}
