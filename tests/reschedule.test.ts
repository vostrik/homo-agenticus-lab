import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';
import { events } from '../src/analytics.js';

describe('POST /talks/:id/reschedule', () => {
  const app = buildApp();

  it('moves a talk to a free slot', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/t4/reschedule', payload: { slot: '2026-10-23T14:00:00+03:00' } });
    expect(res.statusCode).toBe(200);
    expect(res.json().slot).toBe('2026-10-23T14:00:00+03:00');
  });

  it('rejects a taken slot with 409 and sends talk_reschedule_started', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/t4/reschedule', payload: { slot: '2026-10-23T10:00:00+03:00' } });
    expect(res.statusCode).toBe(409);
    const sent = events.filter((e) => e.name === 'talk_reschedule_started');
    expect(sent[sent.length - 1]?.props).toMatchObject({ talkId: 't4', clashWith: 't2', outcome: 'blocked' });
  });

  it('returns 404 for an unknown talk', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/nope/reschedule', payload: { slot: '2026-10-23T14:00:00+03:00' } });
    expect(res.statusCode).toBe(404);
  });
});
