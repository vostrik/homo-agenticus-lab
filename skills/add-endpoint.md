---
name: add-endpoint
description: Использовать, когда задача добавляет новый HTTP-маршрут.
---

1. Написать тест в `tests/<фича>.test.ts` до реализации.
2. Добавить маршрут в `src/app.ts`.
3. Ошибку возвращать в формате из `skills/api-conventions.md`:
   `{ "error": { "code": "UPPER_SNAKE", "message": "…" } }`.
4. Обновить `README.md`: строка в таблице API на новый маршрут.
5. Запушить ветку и открыть PR.
