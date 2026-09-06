import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';
import { talks } from '../src/data/talks.js';

describe('schedule service', () => {
  const app = buildApp();

  it('health check responds ok', async () => {
    const res = await app.inject({ method: 'GET', url: '/health' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ status: 'ok' });
  });

  it('returns the list of talks', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks' });
    expect(res.statusCode).toBe(200);
    expect(res.json().length).toBeGreaterThan(0);
  });

  it('returns a talk by id', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/t1' });
    expect(res.statusCode).toBe(200);
    expect(res.json().id).toBe('t1');
  });

  it('returns 404 for unknown talk', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/nope' });
    expect(res.statusCode).toBe(404);
  });

  it('returns tracks with talk counts, sorted by name', async () => {
    const res = await app.inject({ method: 'GET', url: '/tracks' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual([
      { name: 'AI Engineering', talkCount: 1 },
      { name: 'Frontend', talkCount: 1 },
      { name: 'Keynote', talkCount: 1 },
      { name: 'Platform', talkCount: 2 },
    ]);
  });

  it('counts every talk exactly once across tracks', async () => {
    const res = await app.inject({ method: 'GET', url: '/tracks' });
    const total = res
      .json()
      .reduce((sum: number, track: { talkCount: number }) => sum + track.talkCount, 0);
    expect(total).toBe(talks.length);
  });
});
