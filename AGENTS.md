# Aspen AI website

This repository contains an English single-page Next.js starter that exports to GitHub Pages. The original website skill and templates live in `.agents/skills/build-business-website/`.

- Edit page text in `src/content/en.json`.
- Put future images under `public/images/` and account for Next.js's configured GitHub Pages base path when rendering them.
- Run `npm run verify` before opening a pull request. It checks content, TypeScript and the static build.
- Propose website updates through a pull request targeting `main`. When GitHub Pages is enabled, the deployment workflow publishes after a merge to `main`.
