import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /tracks', () => {
  const app = buildApp();

  it('counts talks per track', async () => {
    const res = await app.inject({ method: 'GET', url: '/tracks' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toContainEqual({ track: 'Platform', talks: 2 });
  });
});
