import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('PATCH /talks/:id/tags', () => {
  const app = buildApp();

  it('adds tags to a talk', async () => {
    const res = await app.inject({ method: 'PATCH', url: '/talks/t1/tags', payload: { add: ['ai', 'agents'] } });
    expect(res.statusCode).toBe(200);
    expect(res.json().tags).toEqual(['ai', 'agents']);
  });

  it('removes only the listed tags', async () => {
    const res = await app.inject({ method: 'PATCH', url: '/talks/t1/tags', payload: { remove: ['ai'] } });
    expect(res.json().tags).toEqual(['agents']);
  });

  it('returns 404 for an unknown talk', async () => {
    const res = await app.inject({ method: 'PATCH', url: '/talks/nope/tags', payload: { add: ['x'] } });
    expect(res.statusCode).toBe(404);
    expect(res.json().error.code).toBe('TALK_NOT_FOUND');
  });
});
