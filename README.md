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
| POST  | /talks/validate | проверка длительности доклада |

### POST /talks/validate

| Поле тела | Тип | По умолчанию | Пример |
|-----------|-----|--------------|--------|
| `durationMinutes` | целое, 5–120 | — | `45` |

## Как это работает

1. Агенты берут задачи из [BACKLOG.md](BACKLOG.md) и создают PR.
2. Правила для агентов лежат в [CONTEXT.md](CONTEXT.md), [specs/](specs/) и [skills/](skills/).
3. Гейт `done-gate` выполняет проверки, отмеченные в `specs/definition-of-done.md`.
4. Страж `guard` откатывает правки не-владельца вне `specs/`, `skills/`, `CONTEXT.md`.
