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

  it('filters talks by track', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?track=Platform' });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.length).toBe(2);
    expect(body.map((t: { id: string }) => t.id)).toEqual(['t2', 't4']);
  });

  it('matches the track case-insensitively', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?track=platform' });
    expect(res.statusCode).toBe(200);
    expect(res.json().length).toBe(2);
  });

  it('returns an empty list for an unknown track', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?track=Backend' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual([]);
  });

  it('returns 400 for an empty track', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?track=' });
    expect(res.statusCode).toBe(400);
  });
});
