---
name: add-endpoint
description: Использовать, когда задача добавляет новый HTTP-маршрут.
---

1. Написать тест на маршрут в `tests/<фича>.test.ts`: основной сценарий,
   граница, ошибка — по `specs/testing.md`.
2. Добавить маршрут в `src/app.ts`.
3. Имена параметров, ответ и ошибки — по `skills/api-conventions.md`.
4. Добавить строку в таблицу API в `README.md` — по `specs/documentation.md`.
5. Выполнить `npm run typecheck && npm test` и открыть пул-реквест.
