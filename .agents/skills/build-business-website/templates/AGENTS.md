# {{SITE_NAME}} website — guide for AI assistants

This is the {{SITE_NAME}} website: a {{bilingual (English / 简体中文) | English}} static
site built with Next.js, published to GitHub Pages. Most requests are **content
edits from the site owner** (text, prices, team, case studies, images).
Keep changes small and focused on what was asked.

## Where content lives

| What | File |
| --- | --- |
| All English text | `src/content/en.json` |
| All Chinese text | `src/content/zh.json` |
| Email, phone, social links, routes | `src/content/site.ts` |
| Team photos | `public/images/team/` |
| Case-study images | `public/images/case-studies/` |
| Logos | `public/images/logos/` |

<!-- TODO: list the top-level sections of en.json for this site, e.g.
`home`, `services`, `team`, `contact`, plus `nav`, `footer`, `common`, `meta`. -->

## Rules for content edits

1. **Always edit both languages.** `en.json` and `zh.json` must keep exactly the
   same keys and the same number of items in lists of objects. If only one
   language was given, write the other one yourself in natural, professional
   language (Simplified Chinese for zh).
2. **Don't rename or remove keys** unless asked — components read them.
3. **Images:** put new files in the right `public/images/...` folder with
   lowercase-hyphenated names (`jane-smith.jpg`), and reference them in the JSON
   as `/images/...` (no `public`, no base path). Keep photos under ~300 KB
   (resize to ~900 px wide — `convert in.png -resize 900x -quality 82 out.jpg`
   on Linux, `sips` on macOS). Images attached to a GitHub issue can be
   downloaded from their link with `curl -L`.
4. Text in `[square brackets]` is placeholder copy waiting for real content.
5. Don't change code under `src/components`, `src/app`, `src/i18n`, `src/lib`,
   config files or workflows unless the request needs it. If it does, say so
   clearly in the PR description.
6. Prices are in {{AUD, GST inclusive}} — keep the existing format (`$150`).

## Check your work

```bash
npm ci            # first time only
npm run check     # quick: content check (both languages match, images exist) + type check
npm run verify    # check + full site build — the same as the PR check
npm run dev       # optional: preview at http://localhost:3000 and /zh/
```

## The build must pass — required for every pull request

1. **Before opening a PR, run `npm run verify` and make sure it passes.** Do not
   open a PR with a failing check or build. If it fails, read the error, fix it
   and run it again.
2. **After the PR is open, the "Check pull request" check must go green.** It
   runs the same content check and full build on GitHub. The owner can't merge
   until it passes.
3. **If the PR check fails**, open its log, fix the problem and push the fix to
   the **same branch** — don't open a new PR.
4. In the PR description, confirm the build passed (e.g. "✓ `npm run verify`
   passed").

Common causes of failures: a key added to only one of `en.json` / `zh.json`, a
missing comma or quote in the JSON, an image path that doesn't match a file in
`public/images/`, or a list of objects with a different number of items in each
language.

## Propose the change (opens a pull request)

Never push to `main` directly. When the edit is done and `npm run verify` passes:

```bash
npm run propose -- "Short description of the change"
```

This runs `npm run verify` again (it refuses to open a PR if the check or build
fails), then creates a branch, commits, pushes and opens a pull request for the
owner to review. Merging the PR deploys the site automatically.

### Depending on where you are running

| Environment | How to finish |
| --- | --- |
| **Local clone** (Claude Code, Codex app/CLI, Cursor, Copilot…) | `git pull` before starting, then `npm run propose -- "…"` when done. Needs `gh auth login` once. |
| **Codex in ChatGPT (cloud)** | The environment setup script is `npm ci`. Run `npm run verify` and only tell the user to click **Create PR** once it passes — don't run `npm run propose` (no GitHub CLI there). If the PR check later fails, fix it in the same task so the fix goes to the same PR. |

Whatever the environment, the PR description should say in plain words what
changed on the site, and mention any non-content files you touched.
