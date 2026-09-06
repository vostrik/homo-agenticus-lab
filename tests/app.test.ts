import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('schedule service', () => {
  const app = buildApp();

  it('health check responds ok', async () => {
    const res = await app.inject({ method: 'GET', url: '/health' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ status: 'ok' });
  });

  it('returns the list of talks', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks' });
    expect(res.statusCode).toBe(200);
    expect(res.json().length).toBeGreaterThan(0);
  });

  it('returns a talk by id', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/t1' });
    expect(res.statusCode).toBe(200);
    expect(res.json().id).toBe('t1');
  });

  it('returns 404 for unknown talk', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/nope' });
    expect(res.statusCode).toBe(404);
  });

  it('returns unique speakers sorted by name', async () => {
    const res = await app.inject({ method: 'GET', url: '/speakers' });
    expect(res.statusCode).toBe(200);

    const speakers = res.json() as string[];
    expect(speakers).toEqual([...new Set(speakers)]);
    expect(speakers).toEqual([...speakers].sort((a, b) => a.localeCompare(b, 'ru')));
    expect(speakers).toContain('Павел Востриков');
  });
});
