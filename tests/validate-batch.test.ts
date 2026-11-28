import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('POST /talks/validate-batch', () => {
  const app = buildApp();

  it('accepts a valid batch', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/validate-batch', payload: [{ id: 'n1', durationMinutes: 30 }] });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ valid: 1, errors: [] });
  });

  it('reports bad duration and duplicate ids by index', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/validate-batch', payload: [{ id: 'n1', durationMinutes: 121 }, { id: 't1', durationMinutes: 30 }] });
    expect(res.json().errors).toEqual([{ index: 0, code: 'INVALID_DURATION' }, { index: 1, code: 'DUPLICATE_ID' }]);
  });

  it('returns 400 for an empty batch', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/validate-batch', payload: [] });
    expect(res.statusCode).toBe(400);
    expect(res.json().error.code).toBe('EMPTY_BATCH');
  });
});
