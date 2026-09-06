import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

const url = (name: string) => `/speakers/${encodeURIComponent(name)}/talks`;

describe('GET /speakers/:name/talks', () => {
  const app = buildApp();

  it('returns the talks of a known speaker', async () => {
    const res = await app.inject({ method: 'GET', url: url('Павел Востриков') });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual([
      {
        id: 't1',
        title: 'Homo Agenticus: приручаем свои навыки',
        speaker: 'Павел Востриков',
        track: 'AI Engineering',
        slot: '2026-10-23T10:00:00+03:00',
        durationMinutes: 90,
      },
    ]);
  });

  it('matches the speaker name regardless of case', async () => {
    const res = await app.inject({ method: 'GET', url: url('анна СОКОЛОВА') });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t2']);
  });

  it('ignores surrounding whitespace in the speaker name', async () => {
    const res = await app.inject({ method: 'GET', url: url('  Дмитрий Ким  ') });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t3']);
  });

  it('returns 404 for an unknown speaker', async () => {
    const res = await app.inject({ method: 'GET', url: url('Кто-то Неизвестный') });
    expect(res.statusCode).toBe(404);
    expect(res.json()).toEqual({ error: 'speaker not found' });
  });

  it('returns 404 when the speaker name is only whitespace', async () => {
    const res = await app.inject({ method: 'GET', url: url('   ') });
    expect(res.statusCode).toBe(404);
    expect(res.json()).toEqual({ error: 'speaker not found' });
  });

  it('does not match a speaker name by prefix', async () => {
    const res = await app.inject({ method: 'GET', url: url('Павел') });
    expect(res.statusCode).toBe(404);
    expect(res.json()).toEqual({ error: 'speaker not found' });
  });
});
