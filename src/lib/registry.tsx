"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useState, type ReactNode } from "react";
import { createGlobalStyle, ServerStyleSheet, StyleSheetManager } from "styled-components";

const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  html { color: var(--ink); background: var(--ivory); }
  body { margin: 0; font-family: var(--body); font-size: 1rem; line-height: 1.65; }
  main { display: block; }
  main:focus { outline: none; }
`;

export default function StyledComponentsRegistry({ children }: { children: ReactNode }) {
  const [sheet] = useState(() => new ServerStyleSheet());

  useServerInsertedHTML(() => {
    const styles = sheet.getStyleElement();
    sheet.instance.clearTag();
    return <>{styles}</>;
  });

  const content = <><GlobalStyle />{children}</>;
  if (typeof window !== "undefined") return content;
  return <StyleSheetManager sheet={sheet.instance}>{content}</StyleSheetManager>;
}
