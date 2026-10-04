import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /talks/:id/ics', () => {
  const app = buildApp();

  it('exports a talk as an iCalendar event', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/t2/ics' });
    expect(res.statusCode).toBe(200);
    expect(res.headers['content-type']).toMatch(/text\/calendar/);
    expect(res.body).toContain('SUMMARY:Монорепо без боли');
  });

  it('ends the event after the talk duration, across the hour', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/t1/ics' });
    expect(res.body).toContain('DTSTART:20261023T070000Z');
    expect(res.body).toContain('DTEND:20261023T083000Z');
  });

  it('returns 404 with an error code for an unknown talk', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/nope/ics' });
    expect(res.statusCode).toBe(404);
    expect(res.json().error.code).toBe('TALK_NOT_FOUND');
  });
});
