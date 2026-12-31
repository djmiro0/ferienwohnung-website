import Image from "next/image";
import Link from "next/link";
import { AccommodationDetails } from "@/components/AccommodationDetails";
import { BookingWidget } from "@/components/BookingWidget";
import { Gallery } from "@/components/Gallery";
import { HeroBookingSearch } from "@/components/HeroBookingSearch";
import { PropertyShowcase } from "@/components/PropertyShowcase";
import { RevealObserver } from "@/components/RevealObserver";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StructuredData } from "@/components/StructuredData";
import type { Locale, Messages } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { getPhotos } from "@/lib/photos";
import { businessSlug, rentals } from "@/lib/stays";

function Lines({ value }: { value: string[] }) {
  return value.map((line, index) => (
    <span key={line}>
      {index > 0 && <br />}
      {line}
    </span>
  ));
}

export function HomePage({ locale, messages }: { locale: Locale; messages: Messages }) {
  const { galleries, hero, business } = getPhotos(messages);
  function slide(photo: typeof hero, index: number) {
    return {
      ...photo,
      name: messages.accommodations.items[index].name,
      href: localizedPath(locale, rentals[index].slug),
    };
  }

  const cancellationNote = (
    <p className="booking-cancellation">
      <Link href={localizedPath(locale, "/agb")}>{messages.booking.cancellation}</Link>
    </p>
  );

  return (
    <>
      <SiteHeader
        locale={locale}
        copy={{ common: messages.common, navigation: messages.navigation }}
      />
      <RevealObserver />

      <main id="start" tabIndex={-1} lang={messages.htmlLang}>
        <section className="home-hero" aria-labelledby="hero-title">
          <div className="home-intro">
            <div className="home-copy">
              <h1 id="hero-title">
                <span>{messages.hero.intro}</span>{" "}
                {messages.hero.location}
              </h1>
              <p>{messages.hero.lead}</p>
              <a className="hero-discover" href="#unterkuenfte">
                {messages.hero.discover}
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3v18m-8-8 8 8 8-8" />
                </svg>
              </a>
            </div>
            <PropertyShowcase
              slides={[slide(hero, 0), slide(galleries[1][0], 1), slide(galleries[0][4], 0), slide(galleries[1][11], 1)]}
              copy={messages.gallery}
            />
          </div>
          <div className="home-booking">
            <HeroBookingSearch copy={messages.bookingSearch} />
            <div className="booking-notes">
              <span>{messages.hero.eyebrow}</span>
              {cancellationNote}
            </div>
          </div>
        </section>

        <section className="direct-section section-padding">
          <div className="page-shell direct-grid" data-reveal>
            <div>
              <p className="eyebrow">{messages.direct.eyebrow}</p>
              <h2><Lines value={messages.direct.titleLines} /></h2>
            </div>
            <div className="direct-copy">
              <p>{messages.direct.intro}</p>
              <ol className="benefit-list">
                {messages.direct.benefits.map((benefit, index) => (
                  <li key={benefit.title}>
                    <span>0{index + 1}</span>
                    <div><strong>{benefit.title}</strong><p>{benefit.body}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="unterkuenfte" className="accommodations-section">
          <div className="page-shell section-heading" data-reveal>
            <p className="eyebrow">{messages.accommodations.eyebrow}</p>
            <h2><Lines value={messages.accommodations.titleLines} /></h2>
            <p>{messages.accommodations.intro}</p>
          </div>

          {messages.accommodations.items.map((accommodation, index) => {
            const photos = galleries[index];

            return (
              <article className="accommodation" id={accommodation.id} key={accommodation.id}>
                <div className="page-shell">
                  <header className="accommodation-header" data-reveal>
                    <div>
                      <p className="eyebrow">{accommodation.eyebrow}</p>
                      <p className="accommodation-number">0{index + 1}</p>
                      <h2><Link href={localizedPath(locale, rentals[index].slug)}>{accommodation.name}</Link></h2>
                    </div>
                    <div>
                      <h3>{accommodation.headline}</h3>
                      <p>{accommodation.summary}</p>
                    </div>
                  </header>

                  <ul
                    className="fact-list"
                    aria-label={`${messages.accommodations.factsLabelPrefix} ${accommodation.name}`}
                    data-reveal
                  >
                    {accommodation.facts.map((fact) => <li key={fact}>{fact}</li>)}
                  </ul>

                  <div data-reveal>
                    <Gallery
                      name={accommodation.name}
                      photos={photos}
                      copy={messages.gallery}
                    />
                  </div>

                  <AccommodationDetails
                    accommodation={accommodation}
                    messages={messages}
                    detailsPath={localizedPath(locale, rentals[index].slug)}
                  />
                </div>
              </article>
            );
          })}
        </section>

        <section id="firmen" className="business-section">
          <div className="business-image" data-reveal>
            <Image
              src={business.src}
              alt={business.alt}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
          <div className="business-content" data-reveal>
            <p className="eyebrow">{messages.business.eyebrow}</p>
            <h2>{messages.business.title}</h2>
            <p>{messages.business.intro}</p>
            <ul>
              {messages.business.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
            </ul>
            <Link className="text-link business-link" href={localizedPath(locale, businessSlug)}>
              {messages.business.pageTitle} →
            </Link>
            <a
              className="button button-light"
              href={`mailto:info@ferienwohnungen-northeim.com?subject=${encodeURIComponent(messages.business.mailSubject)}`}
            >
              {messages.business.cta} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section id="buchen" className="booking-section">
          <div className="booking-utility page-shell" data-reveal>
            <p className="price-note">{messages.booking.priceNote}</p>
            <BookingWidget copy={messages.booking} />
            {cancellationNote}
          </div>
        </section>

        <section className="location-section section-padding">
          <div className="page-shell location-grid" data-reveal>
            <div>
              <p className="eyebrow">{messages.location.eyebrow}</p>
              <h2><Lines value={messages.location.titleLines} /></h2>
            </div>
            <div className="location-facts">
              {messages.location.facts.map((fact) => (
                <div key={fact.value}><strong>{fact.value}</strong><span>{fact.label}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section className="page-shell direct-grid section-padding">
          <h2>{messages.faq.title}</h2>
          <div className="faq">
            {messages.faq.items.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="kontakt" className="contact-section section-padding">
          <div className="page-shell contact-inner" data-reveal>
            <p className="eyebrow">{messages.contact.eyebrow}</p>
            <h2><Lines value={messages.contact.titleLines} /></h2>
            <p>{messages.contact.intro}</p>
            <div className="contact-links">
              <a href="tel:+491728690737"><span>{messages.common.phone}</span>+49 172 8690737</a>
              <a href="tel:+4915122030572"><span>{messages.common.phone}</span>+49 151 22030572</a>
              <a href="mailto:info@ferienwohnungen-northeim.com"><span>{messages.common.email}</span>info@ferienwohnungen-northeim.com</a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} messages={messages} />
      <StructuredData locale={locale} messages={messages} />
    </>
  );
}
