import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /stats', () => {
  const app = buildApp();

  it('counts talks and minutes across the conference', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ talks: 5, totalMinutes: 270, averageMinutes: 54 });
  });

  it('handles a track with a single talk', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats?track=Keynote' });
    expect(res.json()).toEqual({ talks: 1, totalMinutes: 60, averageMinutes: 60 });
  });

  it('returns 404 for an unknown track', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats?track=Nope' });
    expect(res.statusCode).toBe(404);
    expect(res.json().error).toBe('track not found');
  });
});
