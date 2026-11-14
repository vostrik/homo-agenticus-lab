# homo-agenticus-lab

Демо-репозиторий практикума **«Homo Agenticus»**: мини-сервис расписания
конференции. Два агента берут задачи из бэклога и открывают пул-реквесты (PR),
а люди управляют ими только текстом: `specs/`, `skills/`, `CONTEXT.md`.

## Быстрый старт

```bash
npm install
npm run dev        # сервис на http://localhost:3000
npm test           # тесты
npm run typecheck  # проверка типов
```

## API

| Метод | Путь        | Описание            |
|-------|-------------|---------------------|
| GET   | /health     | проверка живости    |
| GET   | /talks      | список докладов     |
| GET   | /talks/:id  | доклад по id        |
| GET   | /schedule/now | доклады, идущие в момент `at` |

### GET /schedule/now

| Параметр | Тип | По умолчанию | Пример |
|----------|-----|--------------|--------|
| `at` | ISO 8601 с часовым поясом | текущее время | `2026-10-23T10:30:00+03:00` |

`curl 'http://localhost:3000/schedule/now?at=2026-10-23T10:30:00%2B03:00'`

## Как это работает

1. Агенты берут задачи из [BACKLOG.md](BACKLOG.md) и создают PR.
2. Правила для агентов лежат в [CONTEXT.md](CONTEXT.md), [specs/](specs/) и [skills/](skills/).
3. Гейт `done-gate` выполняет проверки, отмеченные в `specs/definition-of-done.md`.
4. Страж `guard` откатывает правки не-владельца вне `specs/`, `skills/`, `CONTEXT.md`.
