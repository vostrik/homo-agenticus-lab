import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

const valid = {
  title: 'Новый доклад',
  speaker: 'Иван Петров',
  track: 'AI Engineering',
  slot: '2026-10-23T15:00:00+03:00',
  durationMinutes: 45,
};

describe('POST /talks', () => {
  const app = buildApp();

  it('creates a talk and returns it with 201', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks', payload: valid });
    expect(res.statusCode).toBe(201);
    expect(res.json().title).toBe(valid.title);
    expect(res.json().id).toBeTruthy();
  });

  it('returns 400 when a required field is missing', async () => {
    const { speaker, ...withoutSpeaker } = valid;
    const res = await app.inject({ method: 'POST', url: '/talks', payload: withoutSpeaker });
    expect(res.statusCode).toBe(400);
    expect(res.json().error).toBe('speaker is required');
  });

  it('returns 400 when durationMinutes is zero', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks', payload: { ...valid, durationMinutes: 0 } });
    expect(res.statusCode).toBe(400);
    expect(res.json().error).toContain('positive integer');
  });
});
