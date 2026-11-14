import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('search', () => {
  const app = buildApp();

  it('finds talks by title substring', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?q=монорепо' });
    expect(res.json().length).toBe(1);
  });

  it('returns empty array when nothing matches', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?q=zzz' });
    expect(res.json()).toEqual([]);
  });
});
