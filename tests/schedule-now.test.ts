import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /schedule/now', () => {
  const app = buildApp();

  it('returns talks running at the given moment', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule/now?at=2026-10-23T10:30:00%2B03:00' });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t1', 't2']);
  });

  it('returns an empty array when nothing is running', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule/now?at=2026-10-23T23:00:00%2B03:00' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual([]);
  });

  it('returns 400 when at is not a valid timestamp', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule/now?at=завтра' });
    expect(res.statusCode).toBe(400);
    expect(res.json().error).toContain('ISO 8601');
  });
});
