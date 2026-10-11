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
| GET   | /speakers/:name/talks | доклады спикера |

### GET /speakers/:name/talks

| Параметр | Тип | По умолчанию | Пример |
|----------|-----|--------------|--------|
| `name` (в пути) | строка, точное имя | — | `Анна Соколова` |

`curl 'http://localhost:3000/speakers/%D0%90%D0%BD%D0%BD%D0%B0%20%D0%A1%D0%BE%D0%BA%D0%BE%D0%BB%D0%BE%D0%B2%D0%B0/talks'`

## Как это работает

1. Агенты берут задачи из [BACKLOG.md](BACKLOG.md) и создают PR.
2. Правила для агентов лежат в [CONTEXT.md](CONTEXT.md), [specs/](specs/) и [skills/](skills/).
3. Гейт `done-gate` выполняет проверки, отмеченные в `specs/definition-of-done.md`.
4. Страж `guard` откатывает правки не-владельца вне `specs/`, `skills/`, `CONTEXT.md`.
