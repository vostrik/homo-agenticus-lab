import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('POST /talks/import', () => {
  const app = buildApp();

  const csv = 'id,title,speaker,track,slot,durationMinutes\n' +
    'x1,Импорт без боли,Ольга Пак,Platform,2026-10-23T15:00:00+03:00,45';

  it('imports talks from CSV', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/import', headers: { 'content-type': 'text/csv' }, payload: csv });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ imported: 1 });
  });

  it('returns 400 for a CSV without rows', async () => {
    const res = await app.inject({ method: 'POST', url: '/talks/import', headers: { 'content-type': 'text/csv' }, payload: 'id,title' });
    expect(res.statusCode).toBe(400);
    expect(res.json().error.code).toBe('EMPTY_CSV');
  });

  it.skip('rejects duplicate ids', async () => {
    // включить, когда будет проверка дублей
  });
});
