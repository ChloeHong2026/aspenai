// Files in public/ are served from the site root, but on GitHub Pages the site
// lives under a base path (e.g. /my-site). Wrap public paths with this.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return /^https?:\/\//.test(path) ? path : `${basePath}${path}`;
}
