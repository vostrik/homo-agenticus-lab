import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async (request, reply) => {
    const { sort } = request.query as { sort?: string };
    if (sort !== undefined && sort !== 'slot') {
      return reply.code(400).send({ error: 'unknown sort value' });
    }
    if (sort === 'slot') {
      return [...talks].sort((a, b) => a.slot.localeCompare(b.slot));
    }
    return talks;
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
