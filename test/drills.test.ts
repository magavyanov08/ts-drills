import { describe, expect, expectTypeOf, it } from 'vitest';
import { groupBy, pluck, sortBy } from '../src/collections.js';
import { diffPatch, validateDraft, type BookDraft } from '../src/forms.js';
import { isBook, isGenre, parseBooks } from '../src/guards.js';
import { mapPage, paginate } from '../src/page.js';
import { describeState, type RequestState } from '../src/requestState.js';
import { parseIsbn } from '../src/result.js';
import type { Book, Page } from '../src/types.js';

const books: readonly Book[] = Object.freeze([
  { id: 1, title: 'Дюна', author: { id: 1, name: 'Фрэнк Герберт' }, genre: 'sci-fi', year: 1965, rating: 4.8, copiesAvailable: 2 },
  { id: 2, title: 'Хоббит', author: { id: 2, name: 'Дж. Р. Р. Толкин' }, genre: 'fantasy', year: 1937, rating: 4.7, copiesAvailable: 0 },
  { id: 3, title: 'Солярис', author: { id: 3, name: 'Станислав Лем' }, genre: 'sci-fi', year: 1961, rating: null, copiesAvailable: 1 },
]);

describe('1. RequestState и исчерпывающий switch', () => {
  it('описывает каждое состояние', () => {
    const states: RequestState<number>[] = [{ status: 'idle' }, { status: 'loading' }, { status: 'success', data: 3 }, { status: 'error', error: '500' }];
    expect(states.map((s) => describeState(s, (n) => `Найдено: ${String(n)}`))).toEqual(['Введите запрос', 'Загрузка…', 'Найдено: 3', 'Ошибка: 500']);
  });
});

describe('2. Type guards', () => {
  it('отличают книгу от мусора', () => {
    expect(isGenre('fantasy')).toBe(true);
    expect(isGenre('poetry')).toBe(false);
    expect(isBook(books[0])).toBe(true);
    expect(isBook({ ...books[0], genre: 'poetry' })).toBe(false);
    expect(parseBooks(JSON.stringify([books[0], { id: 'x' }]))).toHaveLength(1);
    expect(() => parseBooks('{}')).toThrow(TypeError);
  });
});

describe('3. Обобщённые функции коллекций', () => {
  it('группирует, выбирает поле и сортирует без мутации', () => {
    const groups = groupBy(books, (b) => b.genre);
    expect(groups['sci-fi']?.map((b) => b.id)).toEqual([1, 3]);
    const titles = pluck(books, 'title');
    expectTypeOf(titles).toEqualTypeOf<string[]>();
    expect(sortBy(books, (b) => b.year).map((b) => b.id)).toEqual([2, 3, 1]);
    expect(books.map((b) => b.id)).toEqual([1, 2, 3]);
  });
});

describe('4. Page<T>', () => {
  it('режет страницу и сохраняет метаданные при map', () => {
    const page = paginate(books, 2, 2);
    expect(page).toMatchObject({ total: 3, page: 2, size: 2 });
    expect(page.items.map((b) => b.id)).toEqual([3]);
    expect(paginate(books, 99, 2).page).toBe(2);
    const titles = mapPage(page, (b) => b.title);
    expectTypeOf(titles).toEqualTypeOf<Page<string>>();
    expect(titles.items).toEqual(['Солярис']);
  });
});

describe('5. Utility types в формах', () => {
  const draft: BookDraft = { title: 'Дюна', authorId: 1, genre: 'sci-fi', year: 1965, rating: 4.8, copiesAvailable: 2 };
  it('проверяет черновик', () => {
    expect(validateDraft(draft, 2026)).toEqual({});
    expect(validateDraft({ ...draft, title: 'Д', year: 2100, rating: 7, copiesAvailable: -1 }, 2026)).toEqual({
      title: 'Название: не короче 2 символов',
      year: 'Год от 1450 до 2026',
      rating: 'Рейтинг от 0 до 5',
      copiesAvailable: 'Не может быть отрицательным',
    });
  });
  it('собирает PATCH только из изменённых полей', () => {
    expect(diffPatch(draft, { ...draft, year: 1966, rating: null })).toEqual({ year: 1966, rating: null });
    expect(diffPatch(draft, draft)).toEqual({});
  });
});

describe('6. Result<T, E>', () => {
  it('проверяет ISBN-13 без исключений', () => {
    expect(parseIsbn('978-5-17-118366-0')).toEqual({ ok: true, value: '9785171183660' });
    expect(parseIsbn('978-5-17-118366-7')).toEqual({ ok: false, error: 'Неверная контрольная цифра' });
    expect(parseIsbn('123')).toEqual({ ok: false, error: 'ISBN-13 — это 13 цифр' });
  });
});
