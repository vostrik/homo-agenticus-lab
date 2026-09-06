import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async () => talks);

  app.get('/tracks', async () => {
    const counts = new Map<string, number>();
    for (const talk of talks) {
      counts.set(talk.track, (counts.get(talk.track) ?? 0) + 1);
    }
    return [...counts]
      .map(([name, talkCount]) => ({ name, talkCount }))
      .sort((a, b) => a.name.localeCompare(b.name));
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
