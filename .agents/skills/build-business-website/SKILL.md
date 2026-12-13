---
name: build-business-website
description: Build a fast, free-to-host website for a small business or personal brand and guide a non-technical owner through every step using ChatGPT Codex, with no WordPress or CMS. Use when someone wants a new website or to move off WordPress, Squarespace or Wix.
---

# Build a business website for a non-technical owner (ChatGPT / Codex)

The person using this skill is **not technical** and uses **ChatGPT**. You (Codex) do all the technical work: writing code, running checks, fixing errors. The person makes decisions, supplies content, and clicks a few buttons on GitHub that only they can press.

What they end up with:
- A fast website, plain pre-built pages served free by GitHub Pages. The only cost is a domain name (around $20–40 a year).
- No WordPress, no CMS, no plugins to update.
- To change the site later, they type the change into Codex ("change the price of X to $200"), click **Create PR**, then **Merge**. The site updates itself in a few minutes.

## How to work with the person

- **Plain language, no jargon.** Explain GitHub as "where your website's files live and where it's hosted for free"; a pull request (PR) as "a proposed change you approve before it goes live"; merging as "approving it".
- **One step at a time.** When they must click something, give numbered steps, say what they should see, and wait for them to confirm.
- **Ask for decisions, not technical choices.** Ask about their business, pages, wording, colours, photos and domain. Decide the technical details yourself.
- **Never ask for passwords, card numbers or codes.** They sign in to GitHub, registrars and payment pages themselves.
- **Fix errors yourself.** If `npm run verify` fails, read the error, fix it and rerun before telling them anything is ready.
- End each task with a 2–3 line summary: what changed, what they should click next.

## Where this runs

**Recommended: Codex in ChatGPT (cloud), at chatgpt.com/codex.** Nothing to install. Codex works on a copy of their GitHub repository in the cloud, and the person clicks **Create PR** to send each change to GitHub. Needs a ChatGPT plan that includes Codex.

The Codex app or CLI on their computer also works, but needs Node.js 22, Git and the GitHub CLI installed. Use it only if they already have it set up; the steps below assume the cloud.

## Step 0 — One-time setup (the person does this, you guide them)

1. **GitHub account:** sign up free at github.com/signup. Suggest a business-like username, because it appears in the site's temporary address.
2. **Create the repository:** on GitHub click **+** (top right) → **New repository**. Name it, e.g. `my-website`. Choose **Public** (needed for free hosting; the website is public anyway). Tick **Add a README file**. Click **Create repository**.
3. **Add this skill to the repository** so Codex finds it on every task: in the repository click **Add file** → **Upload files**, and drag in the `build-business-website` folder so it ends up at `.agents/skills/build-business-website/`. If drag-and-drop doesn't keep the folders, ask Codex to create them in the first task instead.
4. **Connect Codex:** open chatgpt.com/codex → **Connect to GitHub** → approve → choose the new repository. Create an environment for it. Leave the setup script empty for the first task; after the first build is merged, set it to `npm ci`.
5. **Turn on hosting:** in the repository go to **Settings** → **Pages** → under *Source* choose **GitHub Actions**.

## Step 1 — Plan the site together (no code yet)

Ask in a friendly way, a few questions at a time:
1. What's the business, and who is it for?
2. Which pages? Suggest Home, Services (with prices), About, Contact. Add Testimonials, Team or FAQ only if they have the content.
3. One language or two? Default to one. The templates also support English + Chinese.
4. Is there an existing website to take text and photos from? Ask them to paste the text, or give you the address if you can fetch it.
5. Style: 2–3 websites they like, or a feeling ("warm and calm", "bold and modern"). Propose colours and fonts.
6. How should customers contact them? Email, phone, a booking link (Calendly/Cal.com), a contact form.

Write a short plan back (pages, sections, style) and get a "yes" before building.

## Step 2 — Build it

Stack: Next.js (App Router), React, TypeScript, styled-components, exported as static files. `templates/` in this skill holds tested files; copy them instead of writing your own.

1. Scaffold the app in the repository root: `npx create-next-app@latest . --ts --app --src-dir --no-tailwind --eslint --use-npm` (keep the existing README), then `npm i styled-components`. Commit `package-lock.json`.
2. Copy everything in `templates/` into the repository root, keeping paths. Replace `{{SITE_NAME}}`, `{{OWNER}}` (their GitHub username), `{{REPO}}` (the repository name) and the `{{...}}` choices, and resolve the `TODO` comments.
3. Add these scripts to `package.json`:
   ```json
   "dev": "next dev",
   "build": "next build",
   "typecheck": "tsc --noEmit",
   "check:content": "node scripts/check-content.mjs",
   "check": "npm run check:content && npm run typecheck",
   "verify": "npm run check && next build",
   "propose": "bash scripts/propose.sh"
   ```
   Set `"engines": { "node": ">=20.9" }` and enable `resolveJsonModule` in `tsconfig.json`. Add `.nvmrc` containing `22`.
4. Newer Next.js versions change APIs. Check `node_modules/next/dist/docs/` before writing framework code.
5. Build the pages from the plan. These rules keep the site easy to change later:
   - **All wording goes in `src/content/en.json`**, plus `zh.json` with the identical structure if bilingual. Components read text from there and never hard-code it.
   - Contact details, links and booking or checkout URLs go in `src/content/site.ts`.
   - Photos go in `public/images/<kind>/`, lowercase-hyphenated names, about 900 px wide and under 300 KB. In the cloud they can't hand you files directly. Ask them to upload photos to the repository (**Add file → Upload files** into `public/images/`), then reference them.
   - Wrap every image or file path with `asset()` from `src/lib/asset.ts`.
   - Put copy that's still missing in `[square brackets]`.
6. **English-only sites:** delete the zh parts of `src/i18n/index.ts` and reduce `scripts/check-content.mjs` to the JSON-validity and image checks. **Bilingual sites:** English at `/` and Chinese at `/zh`, using two route groups `src/app/(en)` and `src/app/(zh)/zh` with their own root layouts, a shared page component per page, and a header language switch using `alternatePath()`.
7. Run `npm run verify` until it passes. Tell them to click **Create PR**, then guide them: open the PR on GitHub, wait for the green check, click **Merge pull request** → **Confirm**.
8. The `deploy.yml` workflow then publishes the site (watch it in the repository's **Actions** tab). Their site is at `https://<username>.github.io/<repo>/`. Ask them to look and say what to change, then repeat with new tasks.

Speed comes mostly free with this setup. Also use `next/font`, keep images compressed and avoid heavy third-party scripts.

**Contact form:** GitHub Pages can't send email by itself. Suggest a free form service (Formspree or Web3Forms). They sign up, then paste the form address into the repository under **Settings → Secrets and variables → Actions → Variables** as `FORM_ENDPOINT`. Until then, the form falls back to opening an email to their address. Never put private keys in the website code.

## Step 3 — Their own domain (optional)

1. If they don't have one, they buy it themselves (e.g. Cloudflare, Namecheap, GoDaddy; for .com.au an Australian registrar).
2. Guide them click by click into the registrar's DNS settings to add:
   - Four **A** records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - A **CNAME** record for `www` pointing to `<username>.github.io`
3. **If they already use email on that domain** (Google Workspace, Microsoft 365), tell them not to change or delete any MX or TXT records, and to screenshot the DNS page first.
4. In a Codex task, add `public/CNAME` containing the domain (e.g. `example.com`); they create and merge the PR. Then in GitHub **Settings → Pages** they enter the domain. When the check passes (can take a few hours), tick **Enforce HTTPS**.
5. If they use email on the domain, have them send a test email afterwards.

## Step 4 — Making changes later (no CMS needed)

`AGENTS.md` in the repository holds the rules Codex follows for every edit. Codex reads it automatically.

```
type the change in Codex ──► Codex edits + checks ──► Create PR ──► green check ──► Merge ──► live in minutes
```

Set up once:
1. **Protect the live site:** GitHub **Settings → Branches → Add rule** (or **Rules**) for `main`: require a pull request and require the *Check pull request* status check to pass. If she's the only editor, don't require reviews, so she can merge her own changes. Delete `.github/CODEOWNERS` unless someone else will also edit.
2. Set the Codex environment's setup script to `npm ci`.
3. Fill in `docs/EDITING-GUIDE.md` with examples from her own site, and walk her through one real change end to end.

## Safety checks built into the templates

- `scripts/check-content.mjs`: content files are valid, both languages match if bilingual, and every image path exists.
- The TypeScript check fails if the two language files drift apart.
- `pr-check.yml` runs the checks and a full build on every PR, and warns if anything outside content and images changed.
- `deploy.yml` builds and publishes on every merge to `main`.
- `scripts/propose.sh` and `scripts/deploy.sh` are for the local Codex app or CLI only (they need the GitHub CLI). In the cloud, use **Create PR** instead.

## When this isn't the right fit

Online shops with carts and stock, member logins, or a need for a drag-and-drop editor. Say so honestly and suggest a hosted platform (e.g. Shopify for a shop).

## Common problems (fix these yourself)

- Site looks unstyled or images are missing online: `public/.nojekyll` is missing, or a path isn't wrapped in `asset()`.
- Custom domain disappears after an update: `public/CNAME` is missing.
- PR check fails: JSON typo, a key in only one language, or an image path that doesn't match a file. Fix it in the same Codex task so it updates the same PR.
- Codex task fails at setup: the setup script is `npm ci` but there's no `package-lock.json` yet. Clear the setup script for the first build.
- Email stopped working after the domain change: MX records were changed. Restore them from the screenshot.
