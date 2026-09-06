import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async () => talks);

  app.get('/schedule/now', async (request, reply) => {
    const { at } = request.query as { at?: string };

    const moment = at === undefined ? new Date() : new Date(at);
    if (Number.isNaN(moment.getTime())) {
      return reply.code(400).send({ error: 'at must be an ISO 8601 date-time' });
    }

    const now = moment.getTime();
    return talks
      .filter((t) => {
        const start = new Date(t.slot).getTime();
        const end = start + t.durationMinutes * 60_000;
        return start <= now && now < end;
      })
      .sort((a, b) => a.slot.localeCompare(b.slot) || a.id.localeCompare(b.id));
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
