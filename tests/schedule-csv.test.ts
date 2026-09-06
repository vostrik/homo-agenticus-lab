import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /schedule.csv', () => {
  const app = buildApp();

  it('returns a header row and one row per talk', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule.csv' });
    expect(res.statusCode).toBe(200);
    const lines = res.body.trim().split('\n');
    expect(lines[0]).toBe('id,title,speaker,track,slot,durationMinutes');
    expect(lines).toHaveLength(6);
  });

  it('serves the csv content type', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule.csv' });
    expect(res.headers['content-type']).toContain('text/csv');
  });

  it('quotes fields so commas in titles do not split columns', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule.csv' });
    expect(res.body).toContain('"Homo Agenticus: приручаем свои навыки"');
  });
});
