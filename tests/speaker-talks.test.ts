import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /speakers/:name/talks', () => {
  const app = buildApp();

  it('returns talks of the given speaker', async () => {
    const res = await app.inject({ method: 'GET', url: '/speakers/' + encodeURIComponent('Дмитрий Ким') + '/talks' });
    expect(res.statusCode).toBe(200);
    expect(res.json().map((t: { id: string }) => t.id)).toEqual(['t3']);
  });

  it('returns 404 for an unknown speaker', async () => {
    const res = await app.inject({ method: 'GET', url: '/speakers/nobody/talks' });
    expect(res.statusCode).toBe(404);
    expect(res.json().error).toBe('speaker not found');
  });

  it('treats an empty name as an unknown route', async () => {
    const res = await app.inject({ method: 'GET', url: '/speakers//talks' });
    expect(res.statusCode).toBe(404);
  });
});
