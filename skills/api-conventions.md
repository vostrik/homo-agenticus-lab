---
name: api-conventions
description: Использовать при работе с API.
---

1. Параметры запроса и поля тела — camelCase, как поля типа `Talk`:
   `sortBy`, `durationMinutes`.
2. Успешный ответ — сами данные, без обёртки.
3. Ошибка — `{ "error": { "code": "UPPER_SNAKE", "message": "…" } }`,
   статус 400 или 404.
4. Время — ISO 8601 с часовым поясом.
