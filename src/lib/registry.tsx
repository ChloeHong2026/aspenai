"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  createGlobalStyle,
  ServerStyleSheet,
  StyleSheetManager,
} from "styled-components";

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    color: #1c1c1c;
    font-family: system-ui, sans-serif;
    line-height: 1.5;
  }

  main {
    max-width: 45rem;
    margin-inline: auto;
    padding: 3rem 1.5rem;
  }

  h1,
  p {
    margin: 0;
  }

  p {
    margin-block-start: 0.5rem;
  }
`;

export default function StyledComponentsRegistry({ children }: { children: ReactNode }) {
  const [sheet] = useState(() => new ServerStyleSheet());

  useServerInsertedHTML(() => {
    const styles = sheet.getStyleElement();
    sheet.instance.clearTag();
    return <>{styles}</>;
  });

  const content = (
    <>
      <GlobalStyle />
      {children}
    </>
  );

  if (typeof window !== "undefined") return content;
  return <StyleSheetManager sheet={sheet.instance}>{content}</StyleSheetManager>;
}
