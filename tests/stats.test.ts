import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /stats', () => {
  const app = buildApp();

  it('counts talks and minutes across the conference', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ talks: 5, totalMinutes: 270, averageMinutes: 54 });
  });

  it('ignores query parameters it does not know', async () => {
    const res = await app.inject({ method: 'GET', url: '/stats?foo=bar' });
    expect(res.json().talks).toBe(5);
  });
});
