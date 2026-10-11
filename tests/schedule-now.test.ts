import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /schedule/now', () => {
  const app = buildApp();

  it('returns talks running at the given moment', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule/now?at=2026-10-23T10:30:00%2B03:00' });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t1', 't2']);
  });

  it('excludes a talk at the exact moment it ends', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule/now?at=2026-10-23T10:45:00%2B03:00' });
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t1']);
  });

  it('returns 400 when at is not a date', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule/now?at=yesterday' });
    expect(res.statusCode).toBe(400);
    expect(res.json().error).toMatch(/ISO 8601/);
  });
});
