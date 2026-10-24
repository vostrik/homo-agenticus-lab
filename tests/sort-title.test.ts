import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /talks?sortBy=title', () => {
  const app = buildApp();

  it('sorts talks by title', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?sortBy=title' });
    expect(res.statusCode).toBe(200);
    const titles = res.json().map((t: { title: string }) => t.title);
    expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b, 'ru')));
  });

  it('keeps the original order without the parameter', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks' });
    expect(res.json()[0].id).toBe('t1');
  });

  it('returns 400 for an unsupported sort field', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?sortBy=speaker' });
    expect(res.statusCode).toBe(400);
    expect(typeof res.json().error).toBe('string');
  });
});
