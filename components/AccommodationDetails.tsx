import Link from "next/link";
import type { Messages } from "@/lib/i18n";

export function AccommodationDetails({ accommodation, messages, detailsPath }: {
  accommodation: Messages["accommodations"]["items"][number];
  messages: Messages;
  detailsPath?: string;
}) {
  return (
    <div className="accommodation-details" data-reveal>
      <div className="accommodation-description">
        <p className="eyebrow">{messages.accommodations.stayEyebrow}</p>
        {accommodation.descriptions.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <p>{messages.accommodations.petsPolicy}</p>
        {detailsPath && (
          <p><Link className="text-link" href={detailsPath}>{accommodation.pageTitle} →</Link></p>
        )}
        <a className="button button-dark" href="#booking-search">
          {messages.accommodations.book} <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div>
        <p className="detail-title">{messages.accommodations.amenitiesTitle}</p>
        <ul className="amenity-list">
          {accommodation.amenities.map((amenity) => <li key={amenity}>{amenity}</li>)}
        </ul>
      </div>
      <div>
        <p className="detail-title">{messages.accommodations.goodToKnow}</p>
        <dl className="stay-list">
          {accommodation.stay.map((item) => (
            <div key={item.term}><dt>{item.term}</dt><dd>{item.detail}</dd></div>
          ))}
        </dl>
      </div>
    </div>
  );
}
