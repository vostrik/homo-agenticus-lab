import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async (request, reply) => {
    const { sort } = request.query as { sort?: unknown };

    if (sort === undefined) {
      return talks;
    }

    if (sort !== 'slot') {
      return reply.code(400).send({ error: "sort must be 'slot'" });
    }

    // Копия: сортировка не должна менять порядок в самом хранилище.
    return [...talks].sort(
      (a, b) => new Date(a.slot).getTime() - new Date(b.slot).getTime(),
    );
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
