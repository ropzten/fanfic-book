/** GitHub Pages project path for this repository. */

export function normalizeBase(value) {
  if (!value || value === "/" || value === "./" || value === ".") return "/";
  let next = String(value).trim();
  if (!next.startsWith("/")) next = `/${next}`;
  if (!next.endsWith("/")) next = `${next}/`;
  return next;
}

export function resolveBase() {
  if (process.env.BASE_PATH) return normalizeBase(process.env.BASE_PATH);
  return "/fanfic-book/";
}
