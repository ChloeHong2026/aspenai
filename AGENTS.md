# Aspen Sync website

This Next.js static site contains a bilingual review preview in English and Simplified Chinese. The original website skill and templates live in `.agents/skills/build-business-website/`.

- Edit text in `src/content/en.json` and `src/content/zh.json`. Keep the same keys and list lengths in both files.
- Put images under `public/images/` and use the base-path helper in `src/lib/asset.ts`.
- Run `npm run verify` before opening a pull request. The deployment workflow publishes merges to `main`.
- Keep unpublished case evidence, client data and internal commercial assumptions out of the public repository. The preview uses an illustrative workflow and a local-only enquiry demo.
