#!/usr/bin/env node
// Validates the site content so AI (or human) edits can't break the build.
//   npm run check:content
// - en.json and zh.json must parse and have the same structure
// - every "/images/..." path must exist in public/
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

function load(lang) {
  const file = join(root, "src/content", `${lang}.json`);
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch (e) {
    errors.push(`src/content/${lang}.json is not valid JSON: ${e.message}`);
    return null;
  }
}

const kind = (v) => (Array.isArray(v) ? "list" : v === null ? "null" : typeof v);

// Same keys and value types in both languages. Lists may differ in length
// only if they hold plain text (e.g. tags); lists of objects must match 1:1.
function compare(a, b, path) {
  if (kind(a) !== kind(b)) {
    errors.push(`${path}: English is a ${kind(a)}, Chinese is a ${kind(b)}`);
    return;
  }
  if (Array.isArray(a)) {
    const objects = a.some((x) => kind(x) === "object") || b.some((x) => kind(x) === "object");
    if (objects && a.length !== b.length) {
      errors.push(`${path}: English has ${a.length} items, Chinese has ${b.length}`);
    }
    for (let i = 0; i < Math.min(a.length, b.length); i++) compare(a[i], b[i], `${path}[${i}]`);
    return;
  }
  if (kind(a) === "object") {
    for (const k of Object.keys(a)) {
      if (!(k in b)) errors.push(`${path}.${k}: missing in zh.json`);
      else compare(a[k], b[k], `${path}.${k}`);
    }
    for (const k of Object.keys(b)) if (!(k in a)) errors.push(`${path}.${k}: missing in en.json`);
  }
}

function checkImages(value, path, lang) {
  if (typeof value === "string" && value.startsWith("/images/")) {
    if (!existsSync(join(root, "public", value))) {
      errors.push(`${lang}.json ${path}: image not found at public${value}`);
    }
  } else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) checkImages(v, `${path}.${k}`, lang);
  }
}

const en = load("en");
const zh = load("zh");
if (en && zh) {
  compare(en, zh, "$");
  checkImages(en, "$", "en");
  checkImages(zh, "$", "zh");
}

if (errors.length) {
  console.error(`✗ Content check failed (${errors.length}):\n` + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
console.log("✓ Content OK (en.json and zh.json match, all images exist)");
