"use client";

import { locales, localeNames, localePath, type Locale } from "@/lib/content";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  return <nav className="language-switcher" aria-label={label}>
    {locales.map((language) => <a
      key={language}
      href={localePath(language)}
      hrefLang={language}
      lang={language}
      aria-label={localeNames[language]}
      aria-current={language === locale ? "page" : undefined}
      onClick={(event) => {
        if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
          event.currentTarget.href = localePath(language) + window.location.hash;
        }
      }}
    >{language.toUpperCase()}</a>)}
  </nav>;
}
