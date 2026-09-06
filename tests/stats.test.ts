import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /stats', () => {
  const app = buildApp();

  it('returns count, total and average duration', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ talks: 5, totalMinutes: 270, averageMinutes: 54 });
  });

  it('rounds the average to a whole number', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats' });
    expect(Number.isInteger(res.json().averageMinutes)).toBe(true);
  });

  it('returns 404 for an unknown nested path', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats/by-track' });
    expect(res.statusCode).toBe(404);
  });
});
