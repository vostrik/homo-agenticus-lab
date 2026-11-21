import Fastify from 'fastify';
import { talks } from './data/talks.js';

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
    const byTrack = new Map<string, { track: string; talks: number; totalMinutes: number }>();
    for (const t of talks) {
      const row = byTrack.get(t.track) ?? { track: t.track, talks: 0, totalMinutes: 0 };
      row.talks += 1;
      row.totalMinutes += t.durationMinutes;
      byTrack.set(t.track, row);
    }
    return [...byTrack.values()].sort((a, b) => b.totalMinutes - a.totalMinutes);
  });

  return app;
}
