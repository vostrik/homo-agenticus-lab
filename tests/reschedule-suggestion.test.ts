import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';
import { events } from '../src/analytics.js';

describe('POST /talks/:id/reschedule', () => {
  const app = buildApp();

  it('suggests the nearest free slot in the track on 409', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/t4/reschedule', payload: { slot: '2026-10-23T10:00:00+03:00' } });
    expect(res.statusCode).toBe(409);
    expect(res.json().nextFreeSlot).toBe(new Date('2026-10-23T11:00:00+03:00').toISOString());
  });

  it('sends talk_reschedule_started with the suggestion', async () => {
    const sent = events.filter((e) => e.name === 'talk_reschedule_started');
    expect(sent[sent.length - 1]?.props).toMatchObject({ talkId: 't4', outcome: 'blocked' });
    expect(sent[sent.length - 1]?.props.nextFreeSlot).toBeTruthy();
  });
});
