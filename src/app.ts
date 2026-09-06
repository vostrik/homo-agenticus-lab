import Fastify from 'fastify';
import { talks, type Talk } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async () => talks);

  app.put('/talks/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const index = talks.findIndex((t) => t.id === id);
    if (index === -1) {
      return reply.code(404).send({ error: 'talk not found' });
    }
    const body = request.body as Partial<Talk> | undefined;
    if (body === undefined || Object.keys(body).length === 0) {
      return reply.code(400).send({ error: 'request body must not be empty' });
    }
    if (body.durationMinutes !== undefined && !Number.isInteger(body.durationMinutes)) {
      return reply.code(400).send({ error: 'durationMinutes must be an integer' });
    }
    const updated = { ...talks[index], ...body, id };
    talks[index] = updated;
    return updated;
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
