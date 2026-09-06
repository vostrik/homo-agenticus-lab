import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async (request, reply) => {
    const { sort_by } = request.query as { sort_by?: string };
    if (sort_by !== undefined && sort_by !== 'title') {
      return reply.code(400).send({ error: { code: "BAD_SORT", message: "sort_by supports title only" } });
    }
    if (sort_by === 'title') {
      return [...talks].sort((a, b) => a.title.localeCompare(b.title, 'ru'));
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
