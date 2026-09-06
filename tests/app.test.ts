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

  it('sorts talks by slot', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?sort=slot' });
    expect(res.statusCode).toBe(200);
    const slots = res.json().map((t: { slot: string }) => new Date(t.slot).getTime());
    expect(slots).toEqual([...slots].sort((a: number, b: number) => a - b));
  });

  it('keeps the storage order untouched after sorting', async () => {
    await app.inject({ method: 'GET', url: '/talks?sort=slot' });
    const res = await app.inject({ method: 'GET', url: '/talks' });
    expect(res.json().map((t: { id: string }) => t.id)).toEqual([
      't1',
      't2',
      't3',
      't4',
      't5',
    ]);
  });

  it('returns 400 for an unknown sort field', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?sort=nope' });
    expect(res.statusCode).toBe(400);
  });
});
