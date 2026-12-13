import { renderPage, pageMetadata, type RouteProps } from "@/components/site-route";
import { staticParams } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = staticParams;

export function generateMetadata({ params }: RouteProps) {
  return pageMetadata("en", params);
}

export default function EnglishPage({ params }: RouteProps) {
  return renderPage("en", params);
}
