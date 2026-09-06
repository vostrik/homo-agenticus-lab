import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /stats', () => {
  const app = buildApp();

  it('counts talks and sums durations over all talks', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({
      talks: 5,
      tracks: 4,
      speakers: 5,
      totalMinutes: 270,
      averageMinutes: 54,
      minMinutes: 30,
      maxMinutes: 90,
    });
  });

  it('collapses min, max and average to one value for a single-talk track', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats?track=Keynote' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({
      talks: 1,
      tracks: 1,
      speakers: 1,
      totalMinutes: 60,
      averageMinutes: 60,
      minMinutes: 60,
      maxMinutes: 60,
    });
  });

  it('returns 404 when the track is unknown', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats?track=Nope' });
    expect(res.statusCode).toBe(404);
    expect(res.json()).toEqual({ error: 'track not found' });
  });

  it('returns 400 when track is empty', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats?track=' });
    expect(res.statusCode).toBe(400);
    expect(res.json()).toEqual({ error: 'track must not be empty' });
  });
});
