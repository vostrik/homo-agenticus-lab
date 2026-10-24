import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('POST /talks/bulk', () => {
  const app = buildApp();

  const valid = { id: 'b1', title: 'Пакетный доклад', speaker: 'Ольга Пак', track: 'Platform', slot: '2026-10-23T16:00:00+03:00', durationMinutes: 30 };

  it('creates every talk of a valid batch', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/bulk', payload: [valid] });
    expect(res.statusCode).toBe(201);
    expect(res.json()).toEqual({ created: ['b1'], failed: [] });
  });

  it('reports duplicates and invalid items by index', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/bulk', payload: [{ ...valid, id: 't1' }, { id: 'b2' }] });
    expect(res.statusCode).toBe(207);
    expect(res.json().failed).toEqual([{ index: 0, code: 'DUPLICATE_ID' }, { index: 1, code: 'INVALID_TALK' }]);
  });

  it('returns 400 for an empty batch', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/bulk', payload: [] });
    expect(res.statusCode).toBe(400);
    expect(res.json().error.code).toBe('EMPTY_BATCH');
  });
});
