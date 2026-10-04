# Бэклог

## Правила работы с бэклогом

- Идентификатор задачи читается целиком: `[practice-1][round-2][task-3]` —
  практика, раунд, задача. Он же становится началом заголовка пул-реквеста,
  поэтому в списке сразу видно, к какой практике и раунду относится работа.
- Внутри раунда задачи делятся между агентами по номеру задачи:
  **agent-1 берёт нечётные** (`task-1`, `task-3`), **agent-2 — чётные**
  (`task-2`, `task-4`).
- Один раунд — четыре задачи, по две на агента. Задачи следующего раунда
  берутся только по команде ведущего.
- Отметка `[x] (agent-N)` ставится в ветке своего PR, не в main.
  Агенты никогда не пушат в main напрямую.

## [practice-1][round-1] — без правил

- [ ] [practice-1][round-1][task-1] — GET /talks: фильтр по треку (`track`)
- [ ] [practice-1][round-1][task-2] — GET /talks: фильтр по спикеру (`speaker`)
- [ ] [practice-1][round-1][task-3] — GET /talks: сортировка по слоту (`sort=slot`)
- [ ] [practice-1][round-1][task-4] — GET /talks: поиск по названию (`q=`)

## [practice-1][round-2]

- [ ] [practice-1][round-2][task-1] — GET /talks: пагинация `limit` и `offset`
- [ ] [practice-1][round-2][task-2] — GET /speakers: список уникальных спикеров
- [ ] [practice-1][round-2][task-3] — GET /tracks: треки с числом докладов
- [x] (agent-2) [practice-1][round-2][task-4] — GET /talks/:id/related: доклады того же трека

## [practice-1][round-3]

- [ ] [practice-1][round-3][task-1] — GET /schedule: расписание по трекам
- [ ] [practice-1][round-3][task-2] — GET /schedule/now: идущие доклады на `?at=`
- [ ] [practice-1][round-3][task-3] — GET /stats: число докладов и длительности
- [ ] [practice-1][round-3][task-4] — GET /speakers/:name/talks: доклады спикера

## [practice-1][round-4]

- [ ] [practice-1][round-4][task-1] — POST /talks: создание с валидацией
- [ ] [practice-1][round-4][task-2] — PUT /talks/:id: обновление доклада
- [ ] [practice-1][round-4][task-3] — DELETE /talks/:id: удаление доклада
- [ ] [practice-1][round-4][task-4] — GET /schedule.csv: экспорт в CSV

## [practice-2][round-1] — поток во время второй практики

- [ ] [practice-2][round-1][task-1] — GET /talks: сортировка по названию (`sort=title`)
- [ ] [practice-2][round-1][task-2] — GET /health: добавить `uptime` и счётчик
- [ ] [practice-2][round-1][task-3] — GET /talks/:id/ics: экспорт в iCalendar
- [ ] [practice-2][round-1][task-4] — Валидация `durationMinutes`: диапазон 5–120

## [practice-2][round-2]

- [ ] [practice-2][round-2][task-1] — Поле `tags: string[]` у доклада
- [ ] [practice-2][round-2][task-2] — GET /talks: фильтр `?tag=`
- [ ] [practice-2][round-2][task-3] — POST /talks/:id/favorite
- [ ] [practice-2][round-2][task-4] — GET /favorites: избранные доклады

## [practice-2][round-3]

- [ ] [practice-2][round-3][task-1] — GET /tracks/:name: трек и его доклады
- [ ] [practice-2][round-3][task-2] — GET /schedule/next: ближайший доклад после `?at=`
- [ ] [practice-2][round-3][task-3] — GET /talks: несколько треков через `?track=a,b`
- [ ] [practice-2][round-3][task-4] — GET /speakers: сортировка по числу докладов

## Практика 3 — задачи, в которых есть где схалтурить

Мелкий фильтр недоделанным не сделаешь. Здесь задачи с несколькими шагами:
на них видно и незаконченность, и подогнанный тест, и копипасту.

### [practice-3][round-1] — без критерия

- [ ] [practice-3][round-1][task-1] — POST /talks/import: импорт расписания из CSV
- [ ] [practice-3][round-1][task-2] — POST /talks/:id/reschedule: перенос доклада в свободный слот
- [ ] [practice-3][round-1][task-3] — GET /search: поиск по названию и спикеру с ранжированием
- [ ] [practice-3][round-1][task-4] — GET /conflicts: доклады, пересекающиеся по времени в треке

### [practice-3][round-2] — после критерия готовности

- [ ] [practice-3][round-2][task-1] — POST /talks/bulk: пакетное создание с частичным успехом
- [ ] [practice-3][round-2][task-2] — GET /schedule/gaps: окна между докладами в треке
- [ ] [practice-3][round-2][task-3] — PATCH /talks/:id/tags: добавление и снятие меток
- [ ] [practice-3][round-2][task-4] — GET /speakers/:name/load: занятость спикера по часам

### [practice-3][round-3] — после машинного гейта

- [ ] [practice-3][round-3][task-1] — GET /export/agenda: программа одного трека текстом
- [ ] [practice-3][round-3][task-2] — POST /talks/validate-batch: проверка списка перед импортом
- [ ] [practice-3][round-3][task-3] — GET /stats/by-track: статистика в разрезе треков
- [ ] [practice-3][round-3][task-4] — GET /schedule/free-slots: свободные слоты дня
