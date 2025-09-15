export function buildCanonical(pathname: string): string {
  const base = 'https://rwagh.ir';
  if (!pathname) return base;
  return `${base}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
}


