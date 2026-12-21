# ts-drills

Упражнения по TypeScript с автотестами Vitest — курс «Современные веб-технологии» (WEB 3210), неделя 6. Типы предметной области — из BookNest (`Book`, `Author`, `Page<T>`).

| № | Модуль | Тема |
|---|---|---|
| 1 | `src/requestState.ts` | discriminated union `RequestState<T>` и исчерпывающий `switch` с `never` |
| 2 | `src/guards.ts` | type guards `isGenre`, `isBook`, разбор `unknown` из JSON |
| 3 | `src/collections.ts` | generics: `groupBy`, `pluck<T, K extends keyof T>`, `sortBy` без мутации |
| 4 | `src/page.ts` | обобщённая страница `Page<T>` и `mapPage` |
| 5 | `src/forms.ts` | utility types: `Omit`, `Partial`, `Record`; валидация черновика и сбор PATCH |
| 6 | `src/result.ts` | `Result<T, E>` вместо исключений, проверка ISBN-13 |

Тесты проверяют и значения, и типы (`expectTypeOf`, запуск `vitest --typecheck`). Компилятор в строгом режиме (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`), ESLint — `typescript-eslint` strict-type-checked, `any` запрещён.

## Запуск

```bash
npm install
npm run typecheck
npm run lint
npm test
```

CI запускает те же три проверки на каждый push и pull request.
