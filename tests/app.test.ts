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

  it('returns talks of the same track without the talk itself', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/t2/related' });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t4']);
  });

  it('returns an empty list when the track has a single talk', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/t5/related' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual([]);
  });

  it('returns 404 for related talks of an unknown talk', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/nope/related' });
    expect(res.statusCode).toBe(404);
  });
});
