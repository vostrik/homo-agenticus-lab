import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async () => talks);

  app.get('/speakers/:name/talks', async (request, reply) => {
    const { name } = request.params as { name: string };
    const wanted = name.trim().toLowerCase();

    const found = talks
      .filter((t) => t.speaker.toLowerCase() === wanted)
      .sort((a, b) => a.slot.localeCompare(b.slot) || a.id.localeCompare(b.id));

    if (found.length === 0) {
      return reply.code(404).send({ error: 'speaker not found' });
    }
    return found;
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
