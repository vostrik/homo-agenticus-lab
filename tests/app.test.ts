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

  it('searches talks by a substring of the title', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/talks?q=' + encodeURIComponent('монорепо'),
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t2']);
  });

  it('searches case-insensitively and may match several talks', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/talks?q=' + encodeURIComponent('ИНЖЕНЕР'),
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t5']);
  });

  it('returns an empty list when nothing matches the search', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?q=zzz' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual([]);
  });

  it('returns 400 for an empty search query', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?q=' });
    expect(res.statusCode).toBe(400);
  });

  it('returns 400 for a repeated search query', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?q=a&q=b' });
    expect(res.statusCode).toBe(400);
  });
});
