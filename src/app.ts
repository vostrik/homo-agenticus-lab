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

  app.get('/speakers/:name/load', async (request, reply) => {
    const { name } = request.params as { name: string };
    const own = talks.filter((t) => t.speaker === name);
    if (own.length === 0) {
      return reply.code(404).send({ error: { code: 'SPEAKER_NOT_FOUND', message: 'speaker not found' } });
    }
    const byHour: Record<string, number> = {};
    for (const t of own) {
      const start = Date.parse(t.slot);
      const end = Date.parse(t.slot) + t.durationMinutes * 60_000;
      for (let h = start - (start % 3_600_000); h < end; h += 3_600_000) {
        const key = new Date(h).toISOString().slice(0, 13) + ':00Z';
        byHour[key] = (byHour[key] ?? 0) + (Math.min(end, h + 3_600_000) - Math.max(start, h)) / 60_000;
      }
    }
    return byHour;
  });

  return app;
}
