import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';
import { talks } from '../src/data/talks.js';

describe('GET /talks?sort=title', () => {
  const app = buildApp();

  it('returns talks ordered by title when sort=title', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?sort=title' });
    expect(res.statusCode).toBe(200);
    // Русская сортировка ставит кириллицу перед латиницей:
    // Вечерний, Монорепо, Наблюдаемость, Homo Agenticus, TypeScript.
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t5', 't2', 't4', 't1', 't3']);
  });

  it('returns talks in source order when sort is omitted', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks' });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(talks.map((t) => t.id));
  });

  it('leaves the stored talks untouched after sorting', async () => {
    const before = talks.map((t) => t.id);
    await app.inject({ method: 'GET', url: '/talks?sort=title' });
    expect(talks.map((t) => t.id)).toEqual(before);
  });

  it('returns 400 when sort field is unknown', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?sort=speaker' });
    expect(res.statusCode).toBe(400);
    expect(res.json()).toEqual({ error: "invalid 'sort': supported values are title" });
  });

  it('returns 400 when sort is empty', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?sort=' });
    expect(res.statusCode).toBe(400);
    expect(res.json()).toEqual({ error: "invalid 'sort': supported values are title" });
  });

  it('returns 400 when sort is repeated', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?sort=title&sort=title' });
    expect(res.statusCode).toBe(400);
    expect(res.json()).toEqual({ error: "invalid 'sort': supported values are title" });
  });
});
