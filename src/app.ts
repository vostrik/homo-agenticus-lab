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

  app.get('/speakers/:name/talks', async (request, reply) => {
    const { name } = request.params as { name: string };
    const own = talks.filter((t) => t.speaker === name);
    if (own.length === 0) {
      return reply.code(404).send({ error: 'speaker not found' });
    }
    return own;
  });

  return app;
}
