export const solutionIds = [
  "ai-marketing-engine",
  "ai-customer-engagement",
  "ai-business-administration",
  "ai-professional-service-delivery",
  "ai-business-intelligence",
  "ai-knowledge-management",
] as const;

export type SolutionId = (typeof solutionIds)[number];
export type SolutionPath = `/solutions/${SolutionId}/`;

export const casePath = "/case-studies/livestream-content-workflow/" as const;
export const onboardingCasePath = "/case-studies/ai-customer-onboarding/" as const;
export const customerEngagementPath = "/solutions/ai-customer-engagement/" satisfies SolutionPath;

export const navigation = {
  home: "/",
  services: "/services/",
  solutions: "/solutions/",
  pricing: "/pricing/",
  cases: "/case-studies/",
  about: "/about/",
  contact: "/contact/",
} as const;

export const solutionPaths = solutionIds.map((id): SolutionPath => `/solutions/${id}/`);
export const serviceIds = ["ai-quick-start", "custom-ai-solutions", "managed-ai-services"] as const;
export const pricingSections = { implementation: "implementation", managed: "managed-ai-plans" } as const;
export const paths = [...Object.values(navigation), ...solutionPaths, casePath, onboardingCasePath];
export type Path = (typeof paths)[number];

export function staticParams() {
  return paths.map((path) => ({ segments: path.split("/").filter(Boolean) }));
}

export function solutionAt(path: Path) {
  return solutionIds[solutionPaths.indexOf(path as SolutionPath)];
}

export const heroImage = "/images/brand/aspen-architecture.webp";
export const founderPortrait = { src: "/images/team/chloe-coach.webp", width: 1122, height: 1402 } as const;
export const enquiryEmail = "hello@aspensync.com.au";

export function enquiryHref(locale: "en" | "zh", solution?: SolutionId) {
  const path = locale === "en" ? navigation.contact : `/zh${navigation.contact}`;
  return solution ? `${path}?solution=${solution}` : path;
}
