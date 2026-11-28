---
name: add-endpoint
description: Использовать, когда задача добавляет новый HTTP-маршрут (эндпоинт).
---

1. Написать тест на новый маршрут в `tests/` (через `app.inject`).
2. Добавить маршрут в `src/app.ts`.
3. Параметры, ответ и ошибки — по `skills/api-conventions.md`;
   статусы — по `specs/http-status.md`.
4. Обновить README.
5. Прогнать `npm run typecheck` и `npm test`.
6. Запушить свою ветку и открыть PR. В `main` не пушить.
