import en from "@/content/en.json";
import zh from "@/content/zh.json";
import type { Path } from "@/content/site";

export type Locale = "en" | "zh";
export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { en, zh };

export const htmlLang = { en: "en-AU", zh: "zh-CN" } as const;

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}

export function localePath(locale: Locale, path: Path) {
  return locale === "en" ? path : `/zh${path}`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "zh" : "en";
}
