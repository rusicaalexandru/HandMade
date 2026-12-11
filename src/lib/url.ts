/**
 * BASE_URL is "/" locally and "/<repo-name>/" on GitHub Pages project sites.
 * Every internal link goes through href() so both environments work.
 */
const rawBase = import.meta.env.BASE_URL;
export const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export function href(path = '/'): string {
  if (!path || path === '/') return base;
  return `${base}${path.replace(/^\/+/, '')}`;
}
