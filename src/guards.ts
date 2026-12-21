import type { Book, Genre } from './types.js';

const GENRES: readonly Genre[] = ['fantasy', 'sci-fi', 'classic', 'dystopia', 'detective'];

export function isGenre(value: unknown): value is Genre {
  return typeof value === 'string' && (GENRES as readonly string[]).includes(value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function isBook(value: unknown): value is Book {
  if (!isRecord(value) || !isRecord(value.author)) return false;
  return (
    typeof value.id === 'number' &&
    typeof value.title === 'string' &&
    typeof value.author.id === 'number' &&
    typeof value.author.name === 'string' &&
    isGenre(value.genre) &&
    typeof value.year === 'number' &&
    (value.rating === null || typeof value.rating === 'number') &&
    typeof value.copiesAvailable === 'number'
  );
}

export function parseBooks(json: string): Book[] {
  const data: unknown = JSON.parse(json);
  if (!Array.isArray(data)) throw new TypeError('Ожидался массив книг');
  return data.filter(isBook);
}
