export type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };

export const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
export const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

export function parseIsbn(raw: string): Result<string> {
  const digits = raw.replace(/[-\s]/g, '');
  if (!/^\d{13}$/.test(digits)) return err('ISBN-13 — это 13 цифр');
  let sum = 0;
  for (let i = 0; i < 12; i += 1) sum += Number(digits.charAt(i)) * (i % 2 === 0 ? 1 : 3);
  const check = (10 - (sum % 10)) % 10;
  return check === Number(digits.charAt(12)) ? ok(digits) : err('Неверная контрольная цифра');
}
