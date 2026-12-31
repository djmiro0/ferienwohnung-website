import Link from "next/link";
import { getMessages, localizedPath, locales, type Locale } from "@/lib/i18n";

export function TermsPage({ locale }: { locale: Locale }) {
  const { common, legal, navigation, footer, htmlLang } = getMessages(locale);
  const { terms } = legal;

  return (
    <main className="legal-page terms-page" lang={htmlLang}>
      <div className="legal-shell">
        <div className="legal-topbar">
          <Link className="legal-back" href={localizedPath(locale)}>← {terms.back}</Link>
          <nav className="legal-language-switcher" aria-label={navigation.languageLabel}>
            {locales.map((item) => (
              <Link
                key={item}
                href={localizedPath(item, "/agb")}
                hrefLang={getMessages(item).htmlLang}
                lang={getMessages(item).htmlLang}
                aria-label={`${item.toUpperCase()} – ${common.localeNames[item]}`}
                aria-current={locale === item ? "page" : undefined}
              >
                {item.toUpperCase()}
              </Link>
            ))}
          </nav>
        </div>
        <h1>{terms.title}</h1>
        <p className="terms-stand">Ferienwohnungen Northeim · {terms.stand}</p>
        {legal.translationNotice && <p className="legal-notice">{legal.translationNotice}</p>}

        <section>
          <h2>{terms.providerTitle}</h2>
          <p>
            Ferienwohnungen Northeim, Sofija und Lenard Mill, Helene-Weber-Ring 17, 37154 Northeim,{" "}
            <a href="mailto:info@ferienwohnungen-northeim.com">info@ferienwohnungen-northeim.com</a>.
          </p>
        </section>

        {terms.sections.map(({ title, body }) => (
          <section key={title}>
            <h2>{title}</h2>
            <p className="legal-body">{body}</p>
          </section>
        ))}

        <p className="legal-date">
          <Link href={localizedPath(locale, "/impressum")}>{footer.imprint}</Link> ·{" "}
          <Link href={localizedPath(locale, "/datenschutz")}>{footer.privacy}</Link>
        </p>
      </div>
    </main>
  );
}
