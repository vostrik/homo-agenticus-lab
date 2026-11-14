import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /speakers/:name/talks', () => {
  const app = buildApp();

  it('returns the talks of a speaker', async () => {
    const res = await app.inject({ method: 'GET', url: `/speakers/${encodeURIComponent('Анна Соколова')}/talks` });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t2']);
  });

  it('matches the name exactly, case included', async () => {
    const res = await app.inject({ method: 'GET', url: `/speakers/${encodeURIComponent('анна соколова')}/talks` });
    expect(res.statusCode).toBe(404);
  });

  it('returns 404 for an unknown speaker', async () => {
    const res = await app.inject({ method: 'GET', url: '/speakers/Nobody/talks' });
    expect(res.statusCode).toBe(404);
    expect(res.json().error).toBe('speaker not found');
  });
});
