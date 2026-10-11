---
name: add-endpoint
description: Использовать, когда задача добавляет новый HTTP-маршрут (эндпоинт).
---

1. Добавить маршрут в `src/app.ts`.
2. Параметры, ответ и ошибки оформить по `skills/api-conventions.md`;
   ошибка — `{ "error": { "code": "UPPER_SNAKE", "message": "…" } }`.
3. Написать тесты по `specs/testing.md`.
4. Добавить строку о маршруте в таблицу API в `README.md`.
5. Запушить свою ветку и открыть PR.
