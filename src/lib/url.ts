// Prefix a root-relative path with the configured `base`, so links work both
// at a GitHub Pages project URL (/canekauthor/...) and at a custom domain root.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path: string): string {
  if (/^([a-z]+:|\/\/|#)/i.test(path)) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
