#!/usr/bin/env bash
# Turn local edits into a pull request for review.
#
#   npm run propose -- "Update the founder bio"
#
# Works for people and for any AI assistant (Claude Code, Cursor, Copilot,
# ChatGPT agents, ...): make the edits, then run this one command.
# It checks the content, puts the changes on a new branch, pushes it and
# opens a PR against main. Nothing goes live until the PR is merged.
set -euo pipefail
cd "$(dirname "$0")/.."

title="${1:-}"
if [[ -z "$title" ]]; then
  echo 'Usage: npm run propose -- "Short description of the change"'; exit 1
fi

command -v gh >/dev/null || { echo "Needs the GitHub CLI: https://cli.github.com (then run: gh auth login)"; exit 1; }
gh auth status >/dev/null 2>&1 || { echo "Not signed in to GitHub. Run: gh auth login"; exit 1; }

if [[ -z "$(git status --porcelain)" ]]; then
  echo "No changes to propose."; exit 1
fi

echo "▸ Checking content and building the site (same as the PR check)…"
if ! npm run --silent verify >/tmp/site-verify.log 2>&1; then
  tail -30 /tmp/site-verify.log
  echo "✗ The check or build failed — fix the errors above, then run this again. No PR was opened."; exit 1
fi
echo "  ok"

current=$(git rev-parse --abbrev-ref HEAD)
if [[ "$current" == "main" ]]; then
  slug=$(printf '%s' "$title" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-+|-+$//g' | cut -c1-40)
  branch="content/$(date +%Y%m%d-%H%M)-${slug:-update}"
  git switch -q -c "$branch"
else
  branch="$current"
fi

changed=$(git status --porcelain | awk '{print "- `" $2 "`"}')
git add -A
git commit -q -m "$title"
echo "▸ Pushing $branch…"
git push -q -u origin "$branch"

body=$(printf '%s\n\n### Changed files\n%s\n\n✓ `npm run verify` passed (content check + full build).\n\n### Before merging\n- [ ] The \"Check pull request\" check is green\n- [ ] Text reads well in both English and 中文\n\nMerging deploys to GitHub Pages automatically.\n' "$title" "$changed")

if gh pr view "$branch" >/dev/null 2>&1; then
  echo "✓ Pushed to the existing PR: $(gh pr view "$branch" --json url -q .url)"
else
  url=$(gh pr create --base main --head "$branch" --title "$title" --body "$body")
  echo "✓ Pull request opened: $url"
fi
