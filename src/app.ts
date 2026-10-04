import Fastify from 'fastify';
import { endOf, talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async () => talks);

  app.get('/talks/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const talk = talks.find((t) => t.id === id);
    if (!talk) {
      return reply.code(404).send({ error: 'talk not found' });
    }
    return talk;
  });

  app.get('/stats/by-track', async () => {
    const byTrack = new Map<string, { track: string; talks: number; totalMinutes: number; endsAt: string }>();
    for (const t of talks) {
      const row = byTrack.get(t.track) ?? { track: t.track, talks: 0, totalMinutes: 0, endsAt: t.slot };
      row.talks += 1;
      row.totalMinutes += t.durationMinutes;
      if (endOf(t) > Date.parse(row.endsAt)) row.endsAt = new Date(endOf(t)).toISOString();
      byTrack.set(t.track, row);
    }
    return [...byTrack.values()];
  });

  return app;
}
