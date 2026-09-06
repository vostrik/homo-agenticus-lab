import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /schedule', () => {
  const app = buildApp();

  it('groups talks by track', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule' });
    expect(res.statusCode).toBe(200);
    const platform = res.json().find((g: { track: string }) => g.track === 'Platform');
    expect(platform.talks.map((t: { id: string }) => t.id)).toEqual(['t2', 't4']);
  });

  it('returns every talk exactly once across groups', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule' });
    const ids = res.json().flatMap((g: { talks: { id: string }[] }) => g.talks.map((t) => t.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('returns 404 for an unknown nested path', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule/unknown' });
    expect(res.statusCode).toBe(404);
  });
});
