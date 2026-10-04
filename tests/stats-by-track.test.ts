import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /stats/by-track', () => {
  const app = buildApp();

  it('aggregates talks and minutes per track', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats/by-track' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toContainEqual({ track: 'Platform', talks: 2, totalMinutes: 75, endsAt: '2026-10-23T09:30:00.000Z' });
  });

  it('reports a single-talk track', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats/by-track' });
    expect(res.json()).toContainEqual({ track: 'Keynote', talks: 1, totalMinutes: 60, endsAt: '2026-10-23T16:00:00.000Z' });
  });

  it('ignores query parameters it does not know', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats/by-track?foo=bar' });
    expect(res.statusCode).toBe(200);
  });
});
