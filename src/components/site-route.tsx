import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { casePath, navigation, onboardingCasePath, paths, solutionAt, solutionIds, type Path } from "@/content/site";
import { getDictionary, htmlLang, type Dictionary, type Locale } from "@/i18n";
import { AboutPage } from "./about-page";
import { HomePage } from "./home-page";
import { OnboardingCasePage } from "./onboarding-case";
import { PricingPage } from "./pricing-page";
import { CaseDetail, CasesPage, ContactPage, ProductPage, ServicesPage, SolutionsPage } from "./site-pages";
import { SiteFooter, SiteHeader } from "./site-ui";

export type RouteProps = { params: Promise<{ segments?: string[] }> };

async function getPath(params: RouteProps["params"]): Promise<Path> {
  const { segments = [] } = await params;
  const route = segments.length ? `/${segments.join("/")}/` : "/";
  const path = paths.find(candidate => candidate === route);
  if (!path) notFound();
  return path;
}

function pageText(t: Dictionary, path: Path): [string, string] {
  const id = solutionAt(path);
  if (id) {
    const product = t.products[solutionIds.indexOf(id)];
    return [product.title, product.description];
  }
  switch (path) {
    case navigation.home: return [t.shared.tagline, t.meta.home];
    case navigation.services: return [t.meta.services, t.meta.servicesBody];
    case navigation.solutions: return [t.meta.solutions, t.meta.solutionsBody];
    case navigation.pricing: return [t.shared.nav.pricing, t.pricingPage.description];
    case navigation.cases: return [t.meta.cases, t.meta.casesBody];
    case casePath: return [t.caseStudy.title, t.caseStudy.description];
    case onboardingCasePath: return [t.onboardingCase.title, t.onboardingCase.description];
    case navigation.about: return [t.about.title, t.about.description];
    case navigation.contact: return [t.contact.title, t.contact.description];
    default: notFound();
  }
}

export async function pageMetadata(locale: Locale, params: RouteProps["params"]): Promise<Metadata> {
  const path = await getPath(params);
  const t = getDictionary(locale);
  const [heading, description] = pageText(t, path);
  const title = path === "/" ? `${t.shared.brand} | ${heading}` : `${heading} | ${t.shared.brand}`;
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { title, description, type: "website", siteName: t.shared.brand, locale: htmlLang[locale].replace("-", "_") },
    twitter: { card: "summary", title, description },
  };
}

function PageContent({ locale, path }: { locale: Locale; path: Path }) {
  const props = { locale, t: getDictionary(locale) };
  const solution = solutionAt(path);
  if (solution) return <ProductPage {...props} id={solution} />;
  switch (path) {
    case navigation.home: return <HomePage {...props} />;
    case navigation.services: return <ServicesPage {...props} />;
    case navigation.solutions: return <SolutionsPage {...props} />;
    case navigation.pricing: return <PricingPage {...props} />;
    case navigation.cases: return <CasesPage {...props} />;
    case casePath: return <CaseDetail {...props} />;
    case onboardingCasePath: return <OnboardingCasePage {...props} />;
    case navigation.about: return <AboutPage {...props} />;
    case navigation.contact: return <ContactPage {...props} />;
  }
}

export async function renderPage(locale: Locale, params: RouteProps["params"]) {
  const path = await getPath(params);
  const t = getDictionary(locale);
  return (
    <>
      <SiteHeader key={path} locale={locale} t={t} path={path} />
      <main id="main" tabIndex={-1}><PageContent locale={locale} path={path} /></main>
      <SiteFooter locale={locale} t={t} />
    </>
  );
}
