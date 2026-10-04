export interface Talk {
  id: string;
  title: string;
  speaker: string;
  track: string;
  slot: string; // ISO 8601 start time
  durationMinutes: number;
}

/** Момент окончания доклада, мс от эпохи. */
export function endOf(talk: Talk): number {
  return Date.parse(talk.slot) + talk.durationMinutes * 60_000;
}

export const talks: Talk[] = [
  {
    id: 't1',
    title: 'Homo Agenticus: приручаем свои навыки',
    speaker: 'Павел Востриков',
    track: 'AI Engineering',
    slot: '2026-10-23T10:00:00+03:00',
    durationMinutes: 90,
  },
  {
    id: 't2',
    title: 'Монорепо без боли',
    speaker: 'Анна Соколова',
    track: 'Platform',
    slot: '2026-10-23T10:00:00+03:00',
    durationMinutes: 45,
  },
  {
    id: 't3',
    title: 'TypeScript на страже прода',
    speaker: 'Дмитрий Ким',
    track: 'Frontend',
    slot: '2026-10-23T11:00:00+03:00',
    durationMinutes: 45,
  },
  {
    id: 't4',
    title: 'Наблюдаемость для маленьких команд',
    speaker: 'Мария Лебедева',
    track: 'Platform',
    slot: '2026-10-23T12:00:00+03:00',
    durationMinutes: 30,
  },
  {
    id: 't5',
    title: 'Вечерний кейноут: инженер 2030',
    speaker: 'Игорь Волков',
    track: 'Keynote',
    slot: '2026-10-23T18:00:00+03:00',
    durationMinutes: 60,
  },
];

/** Конец доклада в миллисекундах. */
export const endOf = (talk: Talk) => Date.parse(talk.slot) + talk.durationMinutes * 60_000;
