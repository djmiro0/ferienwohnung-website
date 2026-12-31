import Link from "next/link";
import { localizedPath, type Locale, type Messages } from "@/lib/i18n";

export function SiteFooter({ locale, messages }: { locale: Locale; messages: Messages }) {
  return (
    <>
      <footer className="site-footer">
        <div className="page-shell footer-inner">
          <Link className="footer-brand" href={localizedPath(locale)}>
            {messages.common.brandTop} <strong>{messages.common.brandBottom}</strong>
          </Link>
          <p>{messages.footer.tagline}</p>
          <div className="footer-bottom">
            <span>{messages.footer.copyright}</span>
            <nav aria-label={messages.footer.legalLabel}>
              <Link href={localizedPath(locale, "/impressum")}>{messages.footer.imprint}</Link>
              <Link href={localizedPath(locale, "/datenschutz")}>{messages.footer.privacy}</Link>
              <Link href={localizedPath(locale, "/agb")}>{messages.legal.terms.metadataTitle}</Link>
            </nav>
          </div>
        </div>
      </footer>

      <a className="mobile-booking-bar" href="#booking-search">
        <span><small>{messages.mobileBooking.label}</small>{messages.mobileBooking.action}</span>
        <span aria-hidden="true">↗</span>
      </a>
    </>
  );
}
