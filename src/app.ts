import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async () => talks);

  app.get('/stats', async (request, reply) => {
    const { track } = request.query as { track?: string };

    if (track !== undefined && track.trim() === '') {
      return reply.code(400).send({ error: 'track must not be empty' });
    }

    const selected = track === undefined ? talks : talks.filter((t) => t.track === track);
    if (track !== undefined && selected.length === 0) {
      return reply.code(404).send({ error: 'track not found' });
    }

    const durations = selected.map((t) => t.durationMinutes);
    const totalMinutes = durations.reduce((sum, minutes) => sum + minutes, 0);
    const empty = durations.length === 0;

    return {
      talks: selected.length,
      tracks: new Set(selected.map((t) => t.track)).size,
      speakers: new Set(selected.map((t) => t.speaker)).size,
      totalMinutes,
      averageMinutes: empty ? 0 : Math.round((totalMinutes / durations.length) * 10) / 10,
      minMinutes: empty ? 0 : Math.min(...durations),
      maxMinutes: empty ? 0 : Math.max(...durations),
    };
  });

  app.get('/talks/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const talk = talks.find((t) => t.id === id);
    if (!talk) {
      return reply.code(404).send({ error: 'talk not found' });
    }
    return talk;
  });

  return app;
}
