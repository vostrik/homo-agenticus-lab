import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';
import { findConflicts } from '../src/conflicts.js';
import type { Talk } from '../src/data/talks.js';

const talk = (id: string, slot: string, durationMinutes: number, track = 'Platform'): Talk =>
  ({ id, title: id, speaker: id, track, slot, durationMinutes });

describe('findConflicts', () => {
  it('finds overlapping talks in one track', () => {
    const list = [talk('a', '2026-10-23T10:00:00+03:00', 60), talk('b', '2026-10-23T10:30:00+03:00', 30)];
    expect(findConflicts(list)).toEqual([['a', 'b']]);
  });

  it('does not treat back-to-back talks as a conflict', () => {
    const list = [talk('a', '2026-10-23T10:00:00+03:00', 60), talk('b', '2026-10-23T11:00:00+03:00', 30)];
    expect(findConflicts(list)).toEqual([]);
  });

  it('ignores overlaps in different tracks', () => {
    const list = [talk('a', '2026-10-23T10:00:00+03:00', 60), talk('b', '2026-10-23T10:00:00+03:00', 60, 'Frontend')];
    expect(findConflicts(list)).toEqual([]);
  });
});

describe('GET /conflicts', () => {
  const app = buildApp();

  it('returns no conflicts for the current schedule', async () => {
    const res = await app.inject({ method: 'GET', url: '/conflicts' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual([]);
  });

  it('returns 404 for an unknown track', async () => {
    const res = await app.inject({ method: 'GET', url: '/conflicts?track=Nope' });
    expect(res.statusCode).toBe(404);
    expect(res.json().error.code).toBe('TRACK_NOT_FOUND');
  });
});
