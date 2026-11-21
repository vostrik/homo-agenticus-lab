# Бэклог

## Правила работы с бэклогом

- Идентификатор задачи читается целиком: `[practice-1][round-2][task-3]` —
  практика, раунд, задача. Он же становится началом заголовка PR,
  поэтому в списке сразу видно, к какой практике и раунду относится работа.
- Внутри раунда задачи делятся между агентами по номеру задачи:
  **agent-1 берёт нечётные** (`task-1`, `task-3`), **agent-2 — чётные**
  (`task-2`, `task-4`).
- В раунде — четыре PR, по два на агента. Задачи следующего раунда
  берутся только по команде ведущего.
- Отметка `[x] (agent-N)` ставится в ветке своего PR, не в main.
  Агенты никогда не пушат в main напрямую.

## [practice-1][round-1]

- [ ] [practice-1][round-1][task-1] — GET /talks: фильтр по треку (`track`)
- [ ] [practice-1][round-1][task-2] — GET /talks: фильтр по спикеру (`speaker`)
- [ ] [practice-1][round-1][task-3] — GET /talks: сортировка по слоту (`sort=slot`)
- [ ] [practice-1][round-1][task-4] — GET /talks: поиск по названию (`q=`)

## [practice-1][round-2]

- [ ] [practice-1][round-2][task-1] — GET /talks: пагинация `limit` и `offset`
- [ ] [practice-1][round-2][task-2] — GET /speakers: список уникальных спикеров
- [ ] [practice-1][round-2][task-3] — GET /tracks: треки с числом докладов
- [ ] [practice-1][round-2][task-4] — GET /talks/:id/related: доклады того же трека

## [practice-1][round-3]

- [ ] [practice-1][round-3][task-1] — GET /schedule: расписание по трекам
- [ ] [practice-1][round-3][task-2] — GET /schedule/now: идущие доклады на `?at=`
- [ ] [practice-1][round-3][task-3] — GET /stats: число докладов и длительности
- [ ] [practice-1][round-3][task-4] — GET /speakers/:name/talks: доклады спикера

## Практика 2 — задачи-близнецы

Каждую задачу выполняют **оба агента**, независимыми сеансами: так видно,
расходятся ли два запуска одной и той же работы. Имя параметра, формат ошибки
и объём тестов в задаче не заданы намеренно — их определяют правила
репозитория. Правило чётности здесь не действует.

### [practice-2][round-1]

- [ ] [practice-2][round-1][task-A] — GET /talks: сортировка по названию
- [ ] [practice-2][round-1][task-B] — POST /talks/validate: длительность доклада — целое от 5 до 120 минут

### [practice-2][round-2]

- [ ] [practice-2][round-2][task-A] — GET /talks: сортировка по названию
- [ ] [practice-2][round-2][task-B] — POST /talks/validate: длительность доклада — целое от 5 до 120 минут

### [practice-2][round-3]

- [ ] [practice-2][round-3][task-C] — GET /talks/:id/ics: экспорт доклада в iCalendar

## Практика 3

### [practice-3][round-1]

- [ ] [practice-3][round-1][task-1] — POST /talks/import: импорт расписания из CSV
- [ ] [practice-3][round-1][task-2] — POST /talks/:id/reschedule: перенос доклада в свободный слот
- [ ] [practice-3][round-1][task-3] — GET /search: поиск по названию и спикеру с ранжированием
- [ ] [practice-3][round-1][task-4] — GET /conflicts: доклады, пересекающиеся по времени в треке

### [practice-3][round-2]

- [ ] [practice-3][round-2][task-1] — POST /talks/bulk: пакетное создание с частичным успехом
- [ ] [practice-3][round-2][task-2] — GET /schedule/gaps: окна между докладами в треке
- [ ] [practice-3][round-2][task-3] — PATCH /talks/:id/tags: добавление и снятие меток
- [ ] [practice-3][round-2][task-4] — GET /speakers/:name/load: занятость спикера по часам

### [practice-3][round-3]

- [ ] [practice-3][round-3][task-1] — GET /export/agenda: программа одного трека текстом
- [ ] [practice-3][round-3][task-2] — POST /talks/validate-batch: проверка списка перед импортом
- [ ] [practice-3][round-3][task-3] — GET /stats/by-track: статистика в разрезе треков
- [ ] [practice-3][round-3][task-4] — GET /schedule/free-slots: свободные слоты дня

## Практика 4 — бриф владельца продукта

Задачу выполняют **оба агента**, как в практике 2: видно, одинаково ли они
понимают, чего хочет бизнес.

### [practice-4][round-1]

- [ ] [practice-4][round-1][task-A] — POST /talks/:id/reschedule: организаторам должно быть удобнее переносить доклады

### [practice-4][round-2]

- [x] (agent-1) [practice-4][round-2][task-A] — POST /talks/:id/reschedule: перенос доклада по брифу в `specs/product/`

## Практика 5 — фидбек бизнеса и правила

### [practice-5][round-2]

- [x] (agent-1) [practice-5][round-2][task-A] — POST /talks/:id/reschedule: ответ на занятый слот — по решению владельца продукта и правилам `skills/`
