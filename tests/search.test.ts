import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /search', () => {
  const app = buildApp();

  it('ranks a title prefix above a substring', async () => {
    const res = await app.inject({ method: 'GET', url: '/search?q=' + encodeURIComponent('мо') });
    expect(res.statusCode).toBe(200);
    expect(res.json()[0].id).toBe('t2');
  });

  it('finds talks by speaker', async () => {
    const res = await app.inject({ method: 'GET', url: '/search?q=' + encodeURIComponent('Ким') });
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t3']);
  });

  it('returns 400 for an empty query', async () => {
    const res = await app.inject({ method: 'GET', url: '/search?q=' });
    expect(res.statusCode).toBe(400);
    expect(res.json().error.code).toBe('EMPTY_QUERY');
  });
});
