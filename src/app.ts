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

  app.get('/schedule/now', async (request, reply) => {
    const { at } = request.query as { at?: string };
    const moment = at === undefined ? Date.now() : Date.parse(at);
    if (Number.isNaN(moment)) {
      return reply.code(400).send({ error: 'at must be an ISO 8601 date-time' });
    }
    return talks.filter((t) => {
      const start = Date.parse(t.slot);
      return start <= moment && moment < start + t.durationMinutes * 60_000;
    });
  });

  return app;
}
