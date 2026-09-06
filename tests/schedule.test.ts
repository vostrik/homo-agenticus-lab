import { describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';

describe('GET /schedule', () => {
  const app = buildApp();

  it('groups talks by track and sorts each track by slot', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule' });
    expect(res.statusCode).toBe(200);

    const body = res.json() as { track: string; talks: { id: string; slot: string }[] }[];
    expect(body.map((g) => g.track)).toEqual([
      'AI Engineering',
      'Frontend',
      'Keynote',
      'Platform',
    ]);

    const platform = body.find((g) => g.track === 'Platform');
    expect(platform?.talks.map((t) => t.id)).toEqual(['t2', 't4']);

    for (const group of body) {
      const slots = group.talks.map((t) => Date.parse(t.slot));
      expect(slots).toEqual([...slots].sort((a, b) => a - b));
    }
  });

  it('returns a single group when filtered by track', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule?track=Keynote' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual([
      {
        track: 'Keynote',
        talks: [
          {
            id: 't5',
            title: 'Вечерний кейноут: инженер 2030',
            speaker: 'Игорь Волков',
            track: 'Keynote',
            slot: '2026-10-23T18:00:00+03:00',
            durationMinutes: 60,
          },
        ],
      },
    ]);
  });

  it('returns 404 when the track is unknown', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule?track=Nope' });
    expect(res.statusCode).toBe(404);
    expect(res.json()).toEqual({ error: 'track not found' });
  });

  it('returns 400 when track is empty', async () => {
    const res = await app.inject({ method: 'GET', url: '/schedule?track=' });
    expect(res.statusCode).toBe(400);
    expect(res.json()).toEqual({ error: 'track must not be empty' });
  });
});
