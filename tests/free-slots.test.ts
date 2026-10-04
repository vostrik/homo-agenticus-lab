import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /schedule/free-slots', () => {
  const app = buildApp();

  it('returns free windows of the conference day', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule/free-slots?track=Platform' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual([
      { from: '2026-10-23T07:45:00.000Z', to: '2026-10-23T09:00:00.000Z' },
      { from: '2026-10-23T09:30:00.000Z', to: '2026-10-23T16:00:00.000Z' },
    ]);
  });

  it('has no window after a talk that ends the day', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule/free-slots?track=Keynote' });
    expect(res.json()).toEqual([{ from: '2026-10-23T07:00:00.000Z', to: '2026-10-23T15:00:00.000Z' }]);
  });

  it('returns 404 for an unknown track', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule/free-slots?track=Nope' });
    expect(res.statusCode).toBe(404);
    expect(res.json().error.code).toBe('TRACK_NOT_FOUND');
  });
});
