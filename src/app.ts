import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async (request, reply) => {
    const { track } = request.query as { track?: unknown };

    if (track === undefined) {
      return talks;
    }

    if (typeof track !== 'string' || track.trim() === '') {
      return reply.code(400).send({ error: 'track must be a non-empty string' });
    }

    const needle = track.trim().toLowerCase();
    return talks.filter((t) => t.track.toLowerCase() === needle);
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
