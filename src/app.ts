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

  app.get('/stats', async (request, reply) => {
    const { track } = request.query as { track?: string };
    const scope = track === undefined ? talks : talks.filter((t) => t.track === track);
    if (scope.length === 0) {
      return reply.code(404).send({ error: 'track not found' });
    }
    const totalMinutes = scope.reduce((sum, t) => sum + t.durationMinutes, 0);
    return { talks: scope.length, totalMinutes, averageMinutes: totalMinutes / scope.length };
  });

  return app;
}
