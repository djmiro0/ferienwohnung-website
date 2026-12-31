"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

type HeaderCopy = {
  common: {
    brandTop: string;
    brandBottom: string;
    localeNames: Record<Locale, string>;
  };
  navigation: {
    label: string;
    skipToContent: string;
    accommodations: string;
    business: string;
    contact: string;
    book: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
};

const localeLinks: Array<{ locale: Locale; href: string; short: string }> = [
  { locale: "de", href: "/", short: "DE" },
  { locale: "en", href: "/en", short: "EN" },
  { locale: "sr", href: "/sr", short: "SR" },
];

export function SiteHeader({ locale, copy, slug }: { locale: Locale; copy: HeaderCopy; slug?: string }) {
  const home = slug ? (locale === "de" ? "/" : `/${locale}`) : "";
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus({ preventScroll: true });
    };
    const closeOutside = (event: Event) => {
      if (event.target instanceof Node && !toggle.current?.closest("header")?.contains(event.target)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("focusin", closeOutside);
    window.addEventListener("pointerdown", closeOutside);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("focusin", closeOutside);
      window.removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);

  const links = [
    { href: `${home}#unterkuenfte`, label: copy.navigation.accommodations },
    { href: `${home}#firmen`, label: copy.navigation.business },
    { href: `${home}#kontakt`, label: copy.navigation.contact },
  ];

  return (
    <header className={`site-header${open ? " menu-open" : ""}`}>
      <a className="skip-link" href="#start" onClick={() => setOpen(false)}>
        {copy.navigation.skipToContent}
      </a>
      <div className="header-inner">
        <Link className="brand" href={locale === "de" ? "/" : `/${locale}`} onClick={() => setOpen(false)}>
          <span>{copy.common.brandTop}</span>
          <strong>{copy.common.brandBottom}</strong>
        </Link>

        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? copy.navigation.closeMenu : copy.navigation.openMenu}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

        <nav id="main-navigation" className="main-navigation" aria-label={copy.navigation.label}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <div className="language-switcher" role="group" aria-label={copy.navigation.languageLabel}>
            {localeLinks.map((item) => (
              <Link
                key={item.locale}
                href={slug ? `${item.href === "/" ? "" : item.href}/${slug}` : item.href}
                hrefLang={item.locale === "sr" ? "sr-Latn" : item.locale}
                lang={item.locale === "sr" ? "sr-Latn" : item.locale}
                aria-current={locale === item.locale ? "page" : undefined}
                title={copy.common.localeNames[item.locale]}
                aria-label={`${item.short} – ${copy.common.localeNames[item.locale]}`}
                scroll={false}
                onNavigate={() => {
                  setOpen(false);
                  window.scrollTo({ top: 0, behavior: "instant" });
                }}
              >
                {item.short}
              </Link>
            ))}
          </div>
          <Link className="button button-small button-dark" href="#booking-search" onClick={() => setOpen(false)}>
            {copy.navigation.book} <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
