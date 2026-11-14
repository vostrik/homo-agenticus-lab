---
name: add-endpoint
description: Использовать, когда задача добавляет новый HTTP-маршрут (эндпоинт).
---

1. Сначала написать тесты по `specs/testing.md`: основной сценарий,
   граница, ошибка.
2. Добавить маршрут в `src/app.ts`.
3. Параметры, ответ и формат ошибки — по `skills/api-conventions.md`.
4. Обновить `README.md` по `specs/documentation.md`.
5. Прогнать `npm run typecheck && npm test`, открыть PR
   по `specs/pr-description.md`. В `main` не пушить.
