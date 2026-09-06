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

  it('filters talks by speaker', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/talks?speaker=' + encodeURIComponent('Анна Соколова'),
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t2']);
  });

  it('matches the speaker filter case-insensitively', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/talks?speaker=' + encodeURIComponent('анна соколова'),
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t2']);
  });

  it('returns an empty list for an unknown speaker', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?speaker=nobody' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual([]);
  });

  it('returns 400 for an empty speaker filter', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?speaker=' });
    expect(res.statusCode).toBe(400);
  });

  it('returns 400 for a repeated speaker filter', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?speaker=a&speaker=b' });
    expect(res.statusCode).toBe(400);
  });
});
