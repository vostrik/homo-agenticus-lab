import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /schedule/now', () => {
  const app = buildApp();

  it('returns talks running at the given moment', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/schedule/now?at=2026-10-23T11:15:00%2B03:00',
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t1', 't3']);
  });

  it('excludes a talk that ends exactly at the given moment', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/schedule/now?at=2026-10-23T10:45:00%2B03:00',
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t1']);
  });

  it('includes a talk that starts exactly at the given moment', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/schedule/now?at=2026-10-23T18:00:00%2B03:00',
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t5']);
  });

  it('returns an empty list when nothing is running', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/schedule/now?at=2026-10-23T09:00:00%2B03:00',
    });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual([]);
  });

  it('returns 400 when at is not a valid date-time', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule/now?at=not-a-date' });
    expect(res.statusCode).toBe(400);
    expect(res.json()).toEqual({ error: 'at must be an ISO 8601 date-time' });
  });

  it('returns 400 when at is empty', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule/now?at=' });
    expect(res.statusCode).toBe(400);
    expect(res.json()).toEqual({ error: 'at must be an ISO 8601 date-time' });
  });

  it('falls back to the current time when at is omitted', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule/now' });
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.json())).toBe(true);
  });
});
