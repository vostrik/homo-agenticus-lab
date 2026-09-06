import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /health', () => {
  const app = buildApp();

  it('reports status, uptime and talk count', async () => {
    const res = await app.inject({ method: 'GET', url: '/health' });
    expect(res.statusCode).toBe(200);
    expect(res.json().status).toBe('ok');
    expect(res.json().talks).toBe(5);
  });

  it('reports uptime as a non-negative integer', async () => {
    const res = await app.inject({ method: 'GET', url: '/health' });
    expect(Number.isInteger(res.json().uptimeSeconds)).toBe(true);
    expect(res.json().uptimeSeconds).toBeGreaterThanOrEqual(0);
  });

  it('returns 404 for an unknown nested path', async () => {
    const res = await app.inject({ method: 'GET', url: '/health/details' });
    expect(res.statusCode).toBe(404);
  });
});
