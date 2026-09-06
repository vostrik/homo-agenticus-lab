import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('PUT /talks/:id', () => {
  const app = buildApp();

  it('updates the given fields and keeps the rest', async () => {
    const res = await app.inject({ method: 'PUT', url: '/talks/t3', payload: { title: 'Другое название' } });
    expect(res.statusCode).toBe(200);
    expect(res.json().title).toBe('Другое название');
    expect(res.json().speaker).toBe('Дмитрий Ким');
  });

  it('returns 400 for an empty body', async () => {
    const res = await app.inject({ method: 'PUT', url: '/talks/t3', payload: {} });
    expect(res.statusCode).toBe(400);
    expect(res.json().error).toContain('must not be empty');
  });

  it('returns 404 for an unknown talk', async () => {
    const res = await app.inject({ method: 'PUT', url: '/talks/nope', payload: { title: 'x' } });
    expect(res.statusCode).toBe(404);
    expect(res.json().error).toBe('talk not found');
  });
});
