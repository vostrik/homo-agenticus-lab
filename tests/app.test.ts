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

  it('limits the number of talks', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?limit=2' });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t1', 't2']);
  });

  it('skips talks with offset', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?offset=3' });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t4', 't5']);
  });

  it('combines limit and offset', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?limit=2&offset=1' });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t2', 't3']);
  });

  it('returns an empty list when offset is past the end', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?offset=99' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual([]);
  });

  it('rejects invalid pagination params with 400', async () => {
    for (const url of [
      '/talks?limit=0',
      '/talks?limit=-1',
      '/talks?limit=abc',
      '/talks?limit=1.5',
      '/talks?offset=-1',
      '/talks?offset=abc',
    ]) {
      const res = await app.inject({ method: 'GET', url });
      expect(res.statusCode, url).toBe(400);
    }
  });
});
