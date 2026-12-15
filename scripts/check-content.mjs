import { readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";

const languages = ["en", "zh"];
const publicDir = new URL("../public/", import.meta.url);
const imageDir = new URL("images/", publicDir);
const errors = [];

function load(locale) {
  try {
    const file = new URL(`../src/content/${locale}.json`, import.meta.url);
    return JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    errors.push(`${locale}.json: ${error.message}`);
    return null;
  }
}

function compare(en, zh, path) {
  if (Array.isArray(en)) {
    if (!Array.isArray(zh) || en.length !== zh.length) {
      errors.push(`${path}: translated lists must have the same number of entries`);
      return;
    }
    en.forEach((value, i) => compare(value, zh[i], `${path}[${i}]`));
  } else if (en && typeof en === "object") {
    if (!zh || Array.isArray(zh) || typeof zh !== "object") {
      errors.push(`${path}: expected matching objects`);
      return;
    }
    for (const key of Object.keys(en)) {
      if (!Object.hasOwn(zh, key)) errors.push(`${path}.${key}: missing from zh.json`);
      else compare(en[key], zh[key], `${path}.${key}`);
    }
    for (const key of Object.keys(zh)) {
      if (!Object.hasOwn(en, key)) errors.push(`${path}.${key}: missing from en.json`);
    }
  } else if (typeof en !== "string" || !en.trim() || typeof zh !== "string" || !zh.trim()) {
    errors.push(`${path}: both languages must have non-empty text`);
  }
}

function checkImages(value, path) {
  if (typeof value === "string" && value.startsWith("/images/")) {
    const url = new URL(value.slice(1), publicDir);
    if (!url.href.startsWith(imageDir.href) || !statSync(fileURLToPath(url), { throwIfNoEntry: false })?.isFile()) {
      errors.push(`${path}: image not found under public/images: ${value}`);
    }
  } else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) checkImages(child, `${path}.${key}`);
  }
}

const [en, zh] = languages.map(load);
if (en && zh) {
  compare(en, zh, "$");
  if (en.products?.length !== 6) errors.push("The solutions portfolio must describe all six solution routes.");
  if (en.home?.useCases?.cards?.length !== en.products?.length) {
    errors.push("The homepage must include a use case for each solution route.");
  }
  checkImages(en, "en.json");
  checkImages(zh, "zh.json");
}
checkImages("/images/brand/aspen-architecture.webp", "Hero image");
checkImages("/images/team/chloe-coach.webp", "Founder portrait");

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log("English and Chinese website content is valid.");
}
