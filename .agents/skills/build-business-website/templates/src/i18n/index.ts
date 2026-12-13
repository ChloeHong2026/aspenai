import en from "@/content/en.json";
import zh from "@/content/zh.json";

export type Dictionary = typeof en;

// zh.json must have exactly the same shape as en.json — a missing or renamed
// key is a TypeScript error here (run `npm run typecheck`).
const zhChecked: Dictionary = zh;

export const locales = ["en", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const htmlLang: Record<Locale, string> = { en: "en", zh: "zh-CN" };

const dictionaries: Record<Locale, Dictionary> = { en, zh: zhChecked };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** English lives at the site root, Chinese under /zh. */
export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path;
  return `/${locale}${path === "/" ? "/" : path.startsWith("/#") ? path.slice(1) : path}`;
}

/** The same page in the other language, for the header language switch. */
export function alternatePath(pathname: string, target: Locale): string {
  const bare = pathname.replace(/^\/zh(?=\/|$)/, "") || "/";
  return localePath(target, bare);
}

/** Replaces {name} placeholders, e.g. fill("STEP {n}", { n: "01" }). */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));
}
