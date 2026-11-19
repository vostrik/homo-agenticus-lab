import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /stats/by-track', () => {
  const app = buildApp();

  it('aggregates talks and minutes per track', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats/by-track' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toContainEqual({ track: 'Platform', talks: 2, totalMinutes: 75 });
  });

  it('orders tracks by total minutes', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats/by-track' });
    expect(res.json()[0]).toEqual({ track: 'AI Engineering', talks: 1, totalMinutes: 90 });
  });

  it('ignores query parameters it does not know', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats/by-track?foo=bar' });
    expect(res.statusCode).toBe(200);
  });
});
