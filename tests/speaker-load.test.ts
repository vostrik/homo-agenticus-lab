import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /speakers/:name/load', () => {
  const app = buildApp();

  it('splits a long talk across hours', async () => {
    const res = await app.inject({ method: 'GET', url: '/speakers/' + encodeURIComponent('Павел Востриков') + '/load' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ '2026-10-23T07:00Z': 60, '2026-10-23T08:00Z': 30 });
  });

  it('fills a single hour for a short talk', async () => {
    const res = await app.inject({ method: 'GET', url: '/speakers/' + encodeURIComponent('Мария Лебедева') + '/load' });
    expect(res.json()).toEqual({ '2026-10-23T09:00Z': 30 });
  });

  it('returns 404 for an unknown speaker', async () => {
    const res = await app.inject({ method: 'GET', url: '/speakers/Nobody/load' });
    expect(res.statusCode).toBe(404);
    expect(res.json().error.code).toBe('SPEAKER_NOT_FOUND');
  });
});
