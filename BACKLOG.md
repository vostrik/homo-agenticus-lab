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
- [ ] [practice-1][round-2][task-4] — GET /talks/:id/related: доклады того же трека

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

## Практика 2 — задачи-близнецы

Задач меньше, но каждая выполняется **дважды независимыми сеансами**.
Сравнивается не «сделал или нет», а совпали ли два ответа на одну работу.
Раунд входит в идентификатор задачи, поэтому заголовки пул-реквестов
различаются сами.

### [practice-2][round-1] — до формата

- [ ] [practice-2][round-1][task-A] — GET /talks: сортировка по названию
- [ ] [practice-2][round-1][task-B] — проверка длительности: диапазон 5–120

### [practice-2][round-2] — те же задачи после формата

- [ ] [practice-2][round-2][task-A] — GET /talks: сортировка по названию
- [ ] [practice-2][round-2][task-B] — проверка длительности: диапазон 5–120

### [practice-2][round-3] — проверка на новом материале

- [ ] [practice-2][round-3][task-C] — GET /talks/:id/ics: экспорт в iCalendar

Запускается после вброса `skills/deprecations.md`, которого команда не видела.
Тоже дважды.
