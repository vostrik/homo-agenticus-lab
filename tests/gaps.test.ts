import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /schedule/gaps', () => {
  const app = buildApp();

  it('returns the window between two talks of a track', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule/gaps?track=Platform' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual([{ from: '2026-10-23T07:45:00.000Z', to: '2026-10-23T09:00:00.000Z', minutes: 75 }]);
  });

  it('returns no gaps for a track with a single talk', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule/gaps?track=Keynote' });
    expect(res.json()).toEqual([]);
  });

  it('returns 404 for an unknown track', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule/gaps?track=Nope' });
    expect(res.statusCode).toBe(404);
    expect(res.json().error.code).toBe('TRACK_NOT_FOUND');
  });
});
