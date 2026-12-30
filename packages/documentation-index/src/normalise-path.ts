/**
 * Normalise a route, path or Content Collection id to a form with a
 * leading and trailing slash: `footer/coc`, `/footer/coc` and `/footer/coc/`
 * all become `/footer/coc/`. The root stays `/`.
 */
export function normalisePath(path: string): string {
  const doubleSlash = /\/+/g;
  return `/${path}/`.replace(doubleSlash, '/');
}
