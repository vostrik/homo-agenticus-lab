import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async () => talks);

  app.get('/schedule', async () => {
    const byTrack = new Map<string, typeof talks>();
    for (const talk of talks) {
      byTrack.set(talk.track, [...(byTrack.get(talk.track) ?? []), talk]);
    }
    return [...byTrack].map(([track, items]) => ({ track, talks: items }));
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
