import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('POST /talks/validate', () => {
  const app = buildApp();

  it('accepts a duration inside the range', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/validate', payload: { durationMinutes: 45 } });
    expect(res.statusCode).toBe(200);
  });

  it('accepts both bounds', async () => {
    for (const v of [5, 120]) {
      const res = await app.inject({ method: 'POST', url: '/talks/validate', payload: { durationMinutes: v } });
      expect(res.statusCode).toBe(200);
    }
  });

  it('rejects a duration outside the range', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/validate', payload: { durationMinutes: 121 } });
    expect(res.statusCode).toBe(400);
    expect(typeof res.json().error).toBe('string');
  });
});
