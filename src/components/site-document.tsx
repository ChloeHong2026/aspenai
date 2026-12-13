import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "@fontsource-variable/cormorant-garamond";
import "@/app/global.css";
import { htmlLang, type Locale } from "@/i18n";
import StyledComponentsRegistry from "@/lib/registry";

export default function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={htmlLang[locale]}>
      <body><StyledComponentsRegistry>{children}</StyledComponentsRegistry></body>
    </html>
  );
}
