#!/usr/bin/env bash
# Publish the site to GitHub Pages from your machine.
#
#   npm run deploy           build locally as a check, then run the deploy workflow
#   npm run deploy -- --skip-build   just run the workflow
#
# Deploys always happen in GitHub Actions (.github/workflows/deploy.yml), so
# what's live is exactly what's on origin/main. Pushing to main also deploys.
set -euo pipefail

cd "$(dirname "$0")/.."

command -v gh >/dev/null || { echo "Needs the GitHub CLI: https://cli.github.com (then: gh auth login)"; exit 1; }

branch=$(git rev-parse --abbrev-ref HEAD)
if [[ "$branch" != "main" ]]; then
  echo "You're on '$branch'. The workflow deploys origin/main — merge to main first."; exit 1
fi
if [[ -n "$(git status --porcelain)" ]]; then
  echo "You have uncommitted changes; they won't be deployed. Commit and push them first."; exit 1
fi
git fetch -q origin main
if [[ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ]]; then
  echo "Local main differs from origin/main. Run 'git push' (or 'git pull') first."; exit 1
fi

if [[ "${1:-}" != "--skip-build" ]]; then
  echo "▸ Checking the build locally…"
  npm run typecheck
  if [[ -s public/CNAME ]]; then base=""; else base="/$(basename "$(git rev-parse --show-toplevel)")"; fi
  PAGES_BASE_PATH="$base" npm run build >/dev/null
  echo "  ok"
fi

echo "▸ Starting the deploy workflow…"
gh workflow run deploy.yml --ref main
sleep 3
run_id=$(gh run list --workflow deploy.yml --limit 1 --json databaseId -q '.[0].databaseId')
gh run watch "$run_id" --exit-status

url=$(gh api "repos/{owner}/{repo}/pages" -q .html_url 2>/dev/null || true)
echo "✓ Deployed${url:+: $url}"
