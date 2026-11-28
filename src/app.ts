import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async (request, reply) => {
    const { limit, offset } = request.query as { limit?: string; offset?: string };
    const l = limit === undefined ? talks.length : Number(limit);
    const o = offset === undefined ? 0 : Number(offset);
    if (!Number.isInteger(l) || l < 0 || !Number.isInteger(o) || o < 0) {
      return reply.code(400).send({ error: 'limit and offset must be non-negative integers' });
    }
    return talks.slice(o, o + l);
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
