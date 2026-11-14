import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /export/agenda', () => {
  const app = buildApp();

  it('exports the agenda of a track as text', async () => {
    const res = await app.inject({ method: 'GET', url: '/export/agenda?track=Platform' });
    expect(res.statusCode).toBe(200);
    expect(res.headers['content-type']).toMatch(/text\/plain/);
  });

  it('exports a track with a single talk', async () => {
    const res = await app.inject({ method: 'GET', url: '/export/agenda?track=Keynote' });
    expect(res.statusCode).toBe(200);
  });

  it('returns 404 for an unknown track', async () => {
    const res = await app.inject({ method: 'GET', url: '/export/agenda?track=Nope' });
    expect(res.statusCode).toBe(404);
    expect(res.json().error.code).toBe('TRACK_NOT_FOUND');
  });
});
