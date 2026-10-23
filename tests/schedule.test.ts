import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /schedule', () => {
  const app = buildApp();

  it('groups talks by track in slot order', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule' });
    expect(res.statusCode).toBe(200);
    expect(res.json().Platform.map((t: { id: string }) => t.id)).toEqual(['t2', 't4']);
  });

  it('keeps a track with a single talk as a one-item list', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule' });
    expect(res.json().Keynote).toHaveLength(1);
  });
});
