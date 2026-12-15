# Aspen Sync

Aspen Sync website in English and Simplified Chinese.

- [English](https://aspensync.com.au/)
- [简体中文](https://aspensync.com.au/zh/)

With Node.js 22, run `npm ci` and `npm run dev` to preview locally. Run `npm run verify` to check both languages and build the static site.

Local review builds read `ASPENSYNC_ONBOARDING_REVIEW_MINUTES` and `ASPENSYNC_ENGAGEMENT_REVIEW_MINUTES` from `.env.local`. For each value, list the manual, AI and professional review minutes separated by commas. The production build has no review timings.

See the [editing guide](docs/EDITING-GUIDE.md) and [website skill](.agents/skills/build-business-website/SKILL.md).
