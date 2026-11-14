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

  app.get('/tracks', async () => {
    const counts = new Map<string, number>();
    for (const t of talks) counts.set(t.track, (counts.get(t.track) ?? 0) + 1);
    return [...counts].map(([track, talksCount]) => ({ track, talks: talksCount }));
  });

  return app;
}
