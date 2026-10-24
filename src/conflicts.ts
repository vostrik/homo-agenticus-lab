import type { Talk } from './data/talks.js';

const end = (t: Talk) => Date.parse(t.slot) + t.durationMinutes * 60_000;

/** Пары докладов одного трека, чьи интервалы [начало, конец) пересекаются. */
export function findConflicts(list: Talk[]): [string, string][] {
  const pairs: [string, string][] = [];
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i];
      const b = list[j];
      if (a.track === b.track && Date.parse(a.slot) < end(b) && Date.parse(b.slot) < end(a)) {
        pairs.push([a.id, b.id]);
      }
    }
  }
  return pairs;
}
