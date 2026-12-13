import { renderPage, pageMetadata, type RouteProps } from "@/components/site-route";
import { staticParams } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = staticParams;

export function generateMetadata({ params }: RouteProps) {
  return pageMetadata("zh", params);
}

export default function ChinesePage({ params }: RouteProps) {
  return renderPage("zh", params);
}
