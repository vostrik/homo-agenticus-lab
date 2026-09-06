import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /talks/:id/ics', () => {
  const app = buildApp();

  it('returns an iCalendar document', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/t1/ics' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain('BEGIN:VCALENDAR');
  });

  it('serves the calendar content type', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/t1/ics' });
    expect(res.headers['content-type']).toContain('text/calendar');
  });

  it('returns 404 for an unknown talk', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/nope/ics' });
    expect(res.statusCode).toBe(404);
  });
});
