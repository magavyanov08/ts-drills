import type { Page } from './types.js';

export function paginate<T>(items: readonly T[], page: number, size: number): Page<T> {
  const safeSize = Math.max(1, Math.trunc(size));
  const pages = Math.max(1, Math.ceil(items.length / safeSize));
  const safePage = Math.min(Math.max(1, Math.trunc(page)), pages);
  const start = (safePage - 1) * safeSize;
  return { items: items.slice(start, start + safeSize), total: items.length, page: safePage, size: safeSize };
}

export function mapPage<T, U>(page: Page<T>, mapper: (item: T) => U): Page<U> {
  return { ...page, items: page.items.map(mapper) };
}
