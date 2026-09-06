import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /talks?sortBy=title', () => {
  const app = buildApp();

  it('sorts talks by title', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?sortBy=title' });
    expect(res.statusCode).toBe(200);
    expect(res.json()[0].title.localeCompare(res.json()[1].title, 'ru')).toBeLessThan(0);
  });

  it('returns the full list without the parameter', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks' });
    expect(res.json()).toHaveLength(5);
  });

  it('returns 400 for an unsupported sort field', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?sortBy=speaker' });
    expect(res.statusCode).toBe(400);
    expect(res.json().error.code).toBe('BAD_SORT');
  });
});
