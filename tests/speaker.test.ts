import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('speaker filter', () => {
  const app = buildApp();

  it('filters talks by speaker', async () => {
    const res = await app.inject({ method: 'GET', url: '/talks?speaker=Дмитрий Ким' });
    expect(res.statusCode).toBe(200);
    expect(res.json().length).toBe(1);
  });
});
