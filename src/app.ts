import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async () => talks);

  app.get('/schedule/now', async (request, reply) => {
    const { at } = request.query as { at?: string };
    if (at === undefined) {
      return reply.code(400).send({ error: 'at is required' });
    }
    const moment = Date.parse(at);
    if (Number.isNaN(moment)) {
      return reply.code(400).send({ error: 'at must be an ISO 8601 timestamp' });
    }
    return talks.filter((talk) => {
      const start = Date.parse(talk.slot);
      return moment >= start && moment < start + talk.durationMinutes * 60_000;
    });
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
