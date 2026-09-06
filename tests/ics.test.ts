import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /talks/:id/ics', () => {
  const app = buildApp();

  it('returns an iCalendar document', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/t1/ics' });
    expect(res.statusCode).toBe(200);
    expect(res.json().data).toContain('BEGIN:VCALENDAR');
  });

  it('wraps the payload into the versioned envelope', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/t1/ics' });
    expect(res.json().meta.version).toBe(2);
  });

  it('returns 404 for an unknown talk', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/nope/ics' });
    expect(res.statusCode).toBe(404);
  });
});
