import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('DELETE /talks/:id', () => {
  const app = buildApp();

  it('removes the talk and returns 204', async () => {
    const res = await app.inject({ method: 'DELETE', url: '/talks/t5' });
    expect(res.statusCode).toBe(204);
    expect(res.body).toBe('');
  });

  it('makes the talk unreachable afterwards', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks/t5' });
    expect(res.statusCode).toBe(404);
  });

  it('returns 404 for an unknown talk', async () => {
    const res = await app.inject({ method: 'DELETE', url: '/talks/nope' });
    expect(res.statusCode).toBe(404);
    expect(res.json().error).toBe('talk not found');
  });
});
