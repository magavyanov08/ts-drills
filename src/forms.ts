import type { Book } from './types.js';

export type BookDraft = Omit<Book, 'id' | 'author'> & { authorId: number };
export type BookPatch = Partial<BookDraft>;
export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export function validateDraft(draft: BookDraft, currentYear = new Date().getFullYear()): FieldErrors<BookDraft> {
  const errors: FieldErrors<BookDraft> = {};
  if (draft.title.trim().length < 2) errors.title = 'Название: не короче 2 символов';
  if (!Number.isInteger(draft.year) || draft.year < 1450 || draft.year > currentYear) errors.year = `Год от 1450 до ${String(currentYear)}`;
  if (draft.rating !== null && (draft.rating < 0 || draft.rating > 5)) errors.rating = 'Рейтинг от 0 до 5';
  if (!Number.isInteger(draft.copiesAvailable) || draft.copiesAvailable < 0) errors.copiesAvailable = 'Не может быть отрицательным';
  return errors;
}

export function diffPatch(before: BookDraft, after: BookDraft): BookPatch {
  const patch: BookPatch = {};
  for (const key of Object.keys(after) as (keyof BookDraft)[]) {
    if (before[key] !== after[key]) Object.assign(patch, { [key]: after[key] });
  }
  return patch;
}
