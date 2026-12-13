"use client";

import { createContext, useContext, type ReactNode } from "react";
import { getDictionary, localePath, type Dictionary, type Locale } from ".";

type I18n = {
  locale: Locale;
  t: Dictionary;
  /** Prefix an unprefixed route with the current locale. */
  href: (path: string) => string;
};

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value: I18n = {
    locale,
    t: getDictionary(locale),
    href: (path) => localePath(locale, path),
  };
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
