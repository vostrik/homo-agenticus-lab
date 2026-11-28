import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('POST /talks/:id/reschedule', () => {
  const app = buildApp();

  it('moves a talk to a free slot', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/t4/reschedule', payload: { slot: '2026-10-23T14:00:00+03:00' } });
    expect(res.statusCode).toBe(200);
    expect(res.json().slot).toBe('2026-10-23T14:00:00+03:00');
  });

  it('rejects a taken slot in the same track', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/t4/reschedule', payload: { slot: '2026-10-23T10:00:00+03:00' } });
    expect(res.statusCode).toBe(409);
  });

  it('returns 404 for an unknown talk', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/nope/reschedule', payload: { slot: '2026-10-23T14:00:00+03:00' } });
    expect(res.statusCode).toBe(404);
  });
});
