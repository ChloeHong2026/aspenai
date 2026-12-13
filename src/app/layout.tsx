import type { Metadata } from "next";
import type { ReactNode } from "react";
import content from "@/content/en.json";
import StyledComponentsRegistry from "@/lib/registry";

export const metadata: Metadata = {
  title: content.title,
  description: content.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  );
}
