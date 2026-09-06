import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('related talks', () => {
  const app = buildApp();

  it('returns other talks from the same track', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/t2/related' });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t4']);
  });
});
