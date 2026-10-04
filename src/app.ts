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

  app.get('/schedule/gaps', async (request, reply) => {
    const { track } = request.query as { track?: string };
    const inTrack = talks.filter((t) => t.track === track);
    if (!track || inTrack.length === 0) {
      return reply.code(404).send({ error: { code: 'TRACK_NOT_FOUND', message: 'track not found' } });
    }
    const sorted = [...inTrack].sort((a, b) => Date.parse(a.slot) - Date.parse(b.slot));
    const gaps: { from: string; to: string; minutes: number }[] = [];
    for (let i = 1; i < sorted.length; i++) {
      const prevEnd = Date.parse(sorted[i - 1].slot) + sorted[i - 1].durationMinutes * 60_000;
      const nextStart = Date.parse(sorted[i].slot);
      if (nextStart > prevEnd) {
        gaps.push({ from: new Date(prevEnd).toISOString(), to: new Date(nextStart).toISOString(), minutes: (nextStart - prevEnd) / 60_000 });
      }
    }
    return gaps;
  });

  return app;
}
