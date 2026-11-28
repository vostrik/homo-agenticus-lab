import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';
import { events } from '../src/analytics.js';

describe('POST /talks/:id/reschedule', () => {
  const app = buildApp();

  it('moves a talk to the requested slot', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/t4/reschedule', payload: { slot: '2026-10-23T14:00:00+03:00' } });
    expect(res.statusCode).toBe(200);
    expect(res.json().slot).toBe('2026-10-23T14:00:00+03:00');
  });

  it('records talk_moved', async () => {
    expect(events.some((e) => e.name === 'talk_moved' && e.props.talkId === 't4')).toBe(true);
  });

  it('returns 404 for an unknown talk', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/nope/reschedule', payload: { slot: '2026-10-23T14:00:00+03:00' } });
    expect(res.statusCode).toBe(404);
  });
});
