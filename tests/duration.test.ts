import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('POST /talks/validate', () => {
  const app = buildApp();

  it('accepts a duration inside the range', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/validate', payload: { duration_minutes: 45 } });
    expect(res.statusCode).toBe(200);
  });

  it('rejects a duration below the range', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/validate', payload: { duration_minutes: 4 } });
    expect(res.statusCode).toBe(400);
    expect(res.json().error.code).toBe('INVALID_DURATION');
  });

  it('rejects a missing duration', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/validate', payload: {} });
    expect(res.statusCode).toBe(400);
  });
});
