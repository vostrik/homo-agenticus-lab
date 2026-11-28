import Fastify from 'fastify';
import { talks } from './data/talks.js';
import { findConflicts } from './conflicts.js';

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

  app.get('/conflicts', async (request, reply) => {
    const { track } = request.query as { track?: string };
    const scope = track === undefined ? talks : talks.filter((t) => t.track === track);
    if (track !== undefined && scope.length === 0) {
      return reply.code(404).send({ error: { code: 'TRACK_NOT_FOUND', message: 'track not found' } });
    }
    return findConflicts(scope).map(([a, b]) => ({ talks: [a, b] }));
  });

  return app;
}
