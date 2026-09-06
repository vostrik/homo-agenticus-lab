import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async (request, reply) => {
    const { q } = request.query as { q?: string | string[] };

    if (q === undefined) {
      return talks;
    }

    if (typeof q !== 'string' || q.trim() === '') {
      return reply.code(400).send({ error: 'q must be a non-empty string' });
    }

    const needle = q.trim().toLocaleLowerCase();
    return talks.filter((t) => t.title.toLocaleLowerCase().includes(needle));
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
