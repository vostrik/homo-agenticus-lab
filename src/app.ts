import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async (request, reply) => {
    const { speaker } = request.query as { speaker?: string | string[] };

    if (speaker === undefined) {
      return talks;
    }

    if (typeof speaker !== 'string' || speaker.trim() === '') {
      return reply.code(400).send({ error: 'speaker must be a non-empty string' });
    }

    const needle = speaker.trim().toLocaleLowerCase();
    return talks.filter((t) => t.speaker.toLocaleLowerCase() === needle);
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
