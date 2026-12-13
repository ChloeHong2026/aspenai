import { readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";

const contentUrl = new URL("../src/content/en.json", import.meta.url);
const publicDir = new URL("../public/", import.meta.url);

function checkImages(value, path) {
  if (typeof value === "string" && value.startsWith("/images/")) {
    const image = new URL(value.slice(1), publicDir);
    const imageDir = new URL("images/", publicDir);
    if (!image.href.startsWith(imageDir.href) || !statSync(fileURLToPath(image), { throwIfNoEntry: false })?.isFile()) {
      throw new Error(`${path}: image not found in public/images: ${value}`);
    }
  } else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) checkImages(child, `${path}.${key}`);
  }
}

try {
  const content = JSON.parse(readFileSync(contentUrl, "utf8"));
  for (const key of ["title", "description"]) {
    if (typeof content?.[key] !== "string" || !content[key].trim()) {
      throw new Error(`"${key}" must contain text`);
    }
  }
  checkImages(content, "$");
  console.log("Website content is valid.");
} catch (error) {
  console.error(`src/content/en.json: ${error.message}`);
  process.exitCode = 1;
}
